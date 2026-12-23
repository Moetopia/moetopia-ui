import { createServer } from 'node:http'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { chromium } from 'playwright'
import assert from 'node:assert/strict'

const root = process.cwd()
const output = path.join(root, 'artifacts/expanded-ui')
await mkdir(output, { recursive: true })
const require = createRequire(import.meta.url)
const axeSource = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8')
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    const target = path.resolve(root, 'storybook-static', '.' + pathname)
    if (!target.startsWith(path.join(root, 'storybook-static') + path.sep)) { res.writeHead(403).end(); return }
    const content = await readFile(target)
    res.setHeader('Content-Type', ({ '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' })[path.extname(target)] ?? 'application/octet-stream')
    res.end(content)
  } catch { res.writeHead(404).end() }
})
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
const origin = `http://127.0.0.1:${server.address().port}`
const index = JSON.parse(await readFile('storybook-static/index.json', 'utf8'))
const ids = Object.keys(index.entries).filter(id => id.startsWith('library-complete--') && index.entries[id].type === 'story')
const browser = await chromium.launch({ channel: process.env.MOE_BROWSER_CHANNEL || 'msedge' })
const results = []
try {
  await Promise.all([0, 1, 2].map(async worker => {
    const page = await browser.newPage({ viewport: { width: 1000, height: 900 } })
    let errors = []
    page.on('pageerror', error => errors.push(error.message))
    for (const id of ids.filter((_, i) => i % 3 === worker)) {
      errors = []
      const record = { id, errors: [], violations: [] }
      try {
        await page.goto(`${origin}/iframe.html?id=${id}&viewMode=story`)
        await page.locator('.moe-complete-story').waitFor({ timeout: 12000 })
        await page.addScriptTag({ content: axeSource + '\nwindow.__moeAcceptanceAxe = window.axe;' })
        record.violations = await page.evaluate(async () => (await window.__moeAcceptanceAxe.run('#storybook-root', { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] } })).violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })))
        record.errors = [...errors]
      } catch (error) { record.errors = [...errors, error.message] }
      results.push(record)
      if (record.errors.length || record.violations.length) console.log(JSON.stringify(record))
    }
    await page.close()
  }))
  const page = await browser.newPage({ viewport: { width: 1100, height: 1000 } })
  const interactionErrors = []
  page.on('pageerror', error => interactionErrors.push(error.message))
  async function demo(name) {
    const id = ids.find(id => index.entries[id].name.replaceAll(' ', '').toLowerCase() === name.toLowerCase())
    assert.ok(id, `Missing recipe ${name}`)
    await page.goto(`${origin}/iframe.html?id=${id}&viewMode=story`)
    await page.locator('.moe-complete-story').waitFor()
  }
  async function check(name, task) {
    const record = { id: 'interaction:' + name, errors: [], violations: [] }
    try { await task() } catch (error) { record.errors.push(error.message); console.log(JSON.stringify(record)) }
    results.push(record)
  }
  await check('multiselect', async () => {
    await demo('MultiSelect')
    await page.getByRole('combobox', { name: '作品类型', exact: true }).fill('书')
    await page.getByRole('option', { name: '书籍', exact: true }).click()
    assert.match(await page.locator('output').innerText(), /two/)
    await page.getByRole('button', { name: '移除 书籍' }).click()
    assert.equal(await page.locator('output').innerText(), '')
  })
  await check('autocomplete free text', async () => {
    await demo('Autocomplete')
    await page.getByRole('combobox').fill('自由作者名称')
    await page.waitForFunction(() => document.querySelector('output')?.textContent === '自由作者名称')
  })
  await check('tags input', async () => {
    await demo('TagsInput')
    await page.getByRole('textbox', { name: '标签', exact: true }).fill('New')
    await page.keyboard.press('Enter')
    await page.waitForFunction(() => document.querySelector('output')?.textContent?.includes('New'))
    await page.getByRole('button', { name: '移除 Vue' }).click()
    assert.equal((await page.locator('output').innerText()).includes('Vue'), false)
  })
  await check('selectable chip', async () => {
    await demo('Chip')
    const chip = page.getByRole('button', { name: '游戏', exact: true })
    await chip.click()
    assert.equal(await chip.getAttribute('aria-pressed'), 'true')
    await chip.focus()
    await page.keyboard.press('Space')
    assert.equal(await chip.getAttribute('aria-pressed'), 'false')
  })
  await check('fractional rating keyboard', async () => {
    await demo('RatingPrecision')
    const rating = page.getByRole('radio', { name: '3.5', exact: true })
    assert.equal(await rating.getAttribute('aria-checked'), 'true')
    await rating.focus()
    await page.keyboard.press('ArrowRight')
    await page.waitForFunction(() => document.querySelector('[role="radio"][aria-label="4"]')?.getAttribute('aria-checked') === 'true')
  })
  await check('tree selection', async () => {
    await demo('Tree')
    await page.getByRole('treeitem', { name: '游戏', exact: true }).click()
    await page.getByRole('treeitem', { name: '角色扮演', exact: true }).click()
    assert.equal(await page.locator('output').innerText(), '角色扮演')
  })
  await check('editable', async () => {
    await demo('Editable')
    await page.getByRole('button', { name: '编辑', exact: true }).click()
    await page.getByRole('textbox').fill('新的作品名')
    await page.getByRole('button', { name: '保存', exact: true }).click()
    await page.locator('[data-moe-part="EditablePreview"]').filter({ hasText: '新的作品名' }).waitFor()
  })
  await check('form validation and values', async () => {
    await demo('Form')
    await page.getByRole('button', { name: '验证并提交' }).click()
    await page.waitForFunction(() => document.querySelector('input')?.getAttribute('aria-invalid') === 'true')
    await page.getByRole('textbox', { name: '作品标题' }).fill('回归测试作品')
    await page.getByRole('button', { name: '验证并提交' }).click()
    await page.waitForFunction(() => document.querySelector('output')?.textContent?.includes('回归测试作品'))
  })
  await check('alert dialog', async () => {
    await demo('AlertDialog')
    await page.getByRole('button', { name: '打开确认对话框' }).click()
    await page.getByRole('alertdialog').waitFor()
    await page.getByRole('button', { name: '取消', exact: true }).click()
    await page.getByRole('alertdialog').waitFor({ state: 'hidden' })
  })
  await check('popconfirm', async () => {
    await demo('Popconfirm')
    await page.getByRole('button', { name: '弹出确认' }).click()
    await page.getByRole('dialog').waitFor()
    await page.getByRole('button', { name: '取消', exact: true }).click()
    await page.getByRole('dialog').waitFor({ state: 'hidden' })
  })
  await check('menubar checkbox', async () => {
    await demo('Menubar')
    await page.getByRole('menuitem', { name: '文件', exact: true }).click()
    await page.getByRole('menuitemcheckbox', { name: '显示封面' }).click()
    await page.getByRole('menuitem', { name: '文件', exact: true }).click()
    assert.equal(await page.getByRole('menuitemcheckbox', { name: '显示封面' }).getAttribute('aria-checked'), 'true')
  })
  await check('context menu action', async () => {
    await demo('ContextMenu')
    await page.getByText('在此区域点击右键', { exact: true }).click({ button: 'right' })
    await page.getByRole('menuitem', { name: '查看详情' }).click()
    assert.equal(await page.locator('output').innerText(), '2')
  })
  await check('calendar selection', async () => {
    await demo('Calendar')
    const date = page.locator('[data-moe-part="CalendarCellTrigger"][aria-label^="2026年12月18日"]')
    await date.click()
    assert.notEqual(await date.getAttribute('data-selected'), null)
  })
  await check('date segments keyboard', async () => {
    await demo('DateField')
    const segment = page.getByRole('spinbutton').first()
    const before = await segment.getAttribute('aria-valuenow')
    await segment.focus()
    await page.keyboard.press('ArrowUp')
    assert.notEqual(await segment.getAttribute('aria-valuenow'), before)
  })
  await check('color field', async () => {
    await demo('ColorField')
    await page.getByRole('textbox', { name: '十六进制颜色' }).fill('#112233')
    await page.keyboard.press('Tab')
    await page.waitForFunction(() => document.querySelector('output')?.textContent?.toLowerCase().includes('#112233'))
  })
  await check('splitter drag', async () => {
    await demo('Splitter')
    const panel = page.locator('[data-moe-part="SplitterPanel"]').first()
    const before = (await panel.boundingBox()).width
    const handle = await page.locator('[data-moe-part="SplitterResizeHandle"]').boundingBox()
    await page.mouse.move(handle.x + handle.width / 2, handle.y + 30)
    await page.mouse.down()
    await page.mouse.move(handle.x + 80, handle.y + 30, { steps: 8 })
    await page.mouse.up()
    assert.ok(Math.abs((await panel.boundingBox()).width - before) > 10)
  })
  await check('virtual scrolling', async () => {
    await demo('VirtualList')
    assert.ok(await page.getByRole('listitem').count() < 60)
    await page.locator('.moe-virtual-list').evaluate(el => { el.scrollTop = el.scrollHeight })
    await page.locator('[aria-posinset="1000"]').waitFor()
  })
  await check('table filtering sorting selection', async () => {
    await demo('DataTable')
    await page.getByRole('searchbox').fill('作品 0010')
    await page.waitForFunction(() => document.querySelectorAll('.moe-data-table tbody tr').length === 1)
    await page.getByRole('button', { name: '清除搜索' }).click()
    await page.getByRole('button', { name: '发行年份' }).click()
    assert.equal(await page.locator('.moe-data-table tbody tr').first().locator('td').last().innerText(), '2020')
    await page.getByRole('button', { name: '发行年份' }).click()
    assert.equal(await page.locator('.moe-data-table tbody tr').first().locator('td').last().innerText(), '2026')
    await page.getByRole('checkbox', { name: '选择当前页全部行' }).click()
    assert.equal(await page.locator('.moe-data-table tbody [role="checkbox"][aria-checked="true"]').count(), 5)
  })
  await check('file selection limits', async () => {
    await demo('FileUpload')
    await page.locator('input[type="file"]').setInputFiles({ name: 'cover.png', mimeType: 'image/png', buffer: Buffer.from('fixture') })
    assert.match(await page.locator('output').innerText(), /^1/)
    await page.locator('input[type="file"]').setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('fixture') })
    assert.match(await page.locator('output').innerText(), /type/)
    await page.getByRole('button', { name: '移除 cover.png' }).click()
    assert.match(await page.locator('output').innerText(), /^0/)
  })
  await check('sheet', async () => {
    await demo('Sheet')
    await page.getByRole('button', { name: '打开底部面板' }).click()
    await page.getByRole('dialog').waitFor()
    await page.getByRole('button', { name: '关闭', exact: true }).click()
    await page.getByRole('dialog').waitFor({ state: 'hidden' })
  })
  await check('tour', async () => {
    await demo('Tour')
    await page.getByRole('button', { name: '开始资料引导' }).click()
    await page.getByRole('dialog').waitFor()
    await page.getByRole('button', { name: '下一步', exact: true }).click()
    await page.getByRole('heading', { name: '完成', exact: true }).waitFor()
    await page.getByRole('button', { name: '完成', exact: true }).click()
    await page.getByRole('dialog').waitFor({ state: 'hidden' })
  })
  await check('overlay branch', async () => {
    await demo('OverlayBranch')
    await page.getByRole('button', { name: '打开分支弹层' }).click()
    await page.getByText('点击分支按钮不会关闭这里。').waitFor()
    await page.getByRole('button', { name: '独立分支按钮' }).click()
    assert.equal(await page.getByText('点击分支按钮不会关闭这里。').isVisible(), true)
  })
  await check('image loading error recovery and reduced motion', async () => {
    let release
    const gate = new Promise(resolve => { release = resolve })
    await page.route('**/__moe_delayed_cover.svg', async route => { await gate; await route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540"><rect width="960" height="540" fill="#24796f"/></svg>' }) })
    await page.goto(`${origin}/iframe.html?id=media-image--lifecycle&viewMode=story`)
    await page.getByRole('textbox', { name: '资源地址' }).fill(origin + '/__moe_delayed_cover.svg')
    await page.getByRole('button', { name: '加载资源' }).click()
    try {
      await page.locator('.moe-image[data-state="loading"] .moe-image-placeholder').waitFor()
      assert.equal(await page.locator('.moe-image-placeholder').evaluate(el => getComputedStyle(el, '::after').animationName), 'moe-image-shimmer')
      await page.screenshot({ path: path.join(output, 'image-loading.png') })
    } finally { release() }
    await page.locator('.moe-image[data-state="loaded"]').waitFor()
    await page.route('**/__moe_failed_cover.svg', route => route.abort())
    await page.getByRole('textbox', { name: '资源地址' }).fill(origin + '/__moe_failed_cover.svg')
    await page.getByRole('button', { name: '加载资源' }).click()
    await page.locator('.moe-image[data-state="error"]').waitFor()
    await page.getByRole('textbox', { name: '资源地址' }).fill('data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>'))
    await page.getByRole('button', { name: '加载资源' }).click()
    await page.locator('.moe-image[data-state="loaded"]').waitFor()
    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal(await page.locator('.moe-image img').evaluate(el => getComputedStyle(el).transitionDuration), '0s')
    await page.emulateMedia({ reducedMotion: 'no-preference' })
  })
  await check('rapid carousel navigation', async () => {
    await page.goto(`${origin}/iframe.html?id=pages-catalog--default&viewMode=story`)
    await page.locator('.moe-carousel-stage').waitFor()
    await page.getByRole('button', { name: '下一张', exact: true }).click()
    await page.getByRole('button', { name: '下一张', exact: true }).click()
    await page.getByRole('button', { name: '上一张', exact: true }).click()
    await page.getByRole('img', { name: '档案馆概念场景', exact: true }).waitFor()
    assert.equal(await page.locator('.moe-carousel [role="group"]').count(), 1)
  })
  for (const width of [390, 768, 1440]) for (const mode of ['light', 'dark']) {
    const record = { id: `showcase:${width}:${mode}`, errors: [], violations: [] }
    try {
      await page.setViewportSize({ width, height: 1000 })
      await page.goto(`${origin}/iframe.html?id=pages-expanded-library--default&viewMode=story&globals=${encodeURIComponent(`theme:${mode};density:${mode === 'dark' ? 'compact' : 'comfortable'}`)}`)
      await page.locator('.moe-expanded-showcase').waitFor()
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, 'Horizontal page overflow')
      await page.addScriptTag({ content: axeSource + '\nwindow.__moeAcceptanceAxe = window.axe;' })
      record.violations = await page.evaluate(async () => (await window.__moeAcceptanceAxe.run('#storybook-root', { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] } })).violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })))
      await page.locator('.moe-image img').evaluateAll(images => Promise.all(images.filter(image => image.complete).map(image => image.decode().catch(() => {}))))
      await page.evaluate(() => Promise.all(document.getAnimations().filter(animation => animation.effect?.getComputedTiming().iterations !== Infinity).map(animation => animation.finished.catch(() => {}))))
      await page.screenshot({ path: path.join(output, `showcase-${width}-${mode}.png`), fullPage: true })
    } catch (error) { record.errors.push(error.message) }
    results.push(record)
    if (record.errors.length || record.violations.length) console.log(JSON.stringify(record))
  }
  if (interactionErrors.length) results.push({ id: 'interaction:runtime', errors: interactionErrors, violations: [] })
  await page.close()
  const failures = results.filter(result => result.errors.length || result.violations.length)
  await writeFile(path.join(output, 'report.json'), JSON.stringify({ checked: results.length, failures, results }, null, 2))
  console.log(`Expanded UI: ${results.length} stories, ${failures.length} failures`)
  if (failures.length) process.exitCode = 1
} finally { await browser.close(); await new Promise(resolve => { server.closeAllConnections?.(); server.close(resolve) }) }
