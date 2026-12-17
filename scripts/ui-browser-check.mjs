import { createServer } from 'node:http'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const root = process.cwd()
const output = path.join(root, 'artifacts/ui-acceptance')
await mkdir(output, { recursive: true })
const require = createRequire(import.meta.url)
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost')
    const relative = decodeURIComponent(url.pathname).replace(/^\//, '').replace(/^sb\//, 'storybook-static/')
    const target = path.resolve(root, relative)
    if (!target.startsWith(root + path.sep)) { res.writeHead(403).end(); return }
    const content = await readFile(target)
    res.setHeader('Content-Type', mime[path.extname(target)] ?? 'application/octet-stream')
    res.end(content)
  } catch { res.writeHead(404).end() }
})
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
const origin = `http://127.0.0.1:${server.address().port}`
const browser = await chromium.launch({ channel: process.env.MOE_BROWSER_CHANNEL || 'msedge', headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
const errors = []
const results = []
page.on('pageerror', error => errors.push(error.message))
async function story(id, globals = '') {
  await page.goto(`${origin}/sb/iframe.html?id=${id}&viewMode=story&globals=${encodeURIComponent(globals)}`)
  await page.locator('#storybook-root > *').first().waitFor()
  await page.waitForFunction(() => !document.body.classList.contains('sb-show-errordisplay'))
}
async function axe(label) {
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
  const violations = await page.evaluate(async () => (await window.axe.run('#storybook-root', { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] } })).violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })))
  results.push({ label, violations })
  assert.equal(violations.length, 0, `${label}: ${JSON.stringify(violations)}`)
}
try {
  await page.goto(`${origin}/docs/component-picker.html`)
  for (const name of ['Input', 'Carousel', 'Timeline', 'Button']) {
    await page.locator('nav button').filter({ has: page.locator('small') }).filter({ hasText: new RegExp(`^${name}(?:已有|本轮|类似|当前)`) }).click()
    const frame = page.frameLocator('#moe')
    if (name === 'Input') await frame.getByRole('textbox').first().waitFor()
    if (name === 'Carousel') await frame.getByRole('region', { name: '游戏截图' }).waitFor()
    if (name === 'Timeline') await frame.getByRole('list', { name: '出版时间线' }).waitFor()
    if (name === 'Button') await frame.getByRole('button', { name: '继续 · Continue' }).waitFor()
    await page.frameLocator('#hina').locator('#app > *').first().waitFor()
  }
  results.push({ label: 'picker real click navigation', passed: true })

  for (const width of [390, 768, 1440]) for (const mode of ['light', 'dark']) {
    await page.setViewportSize({ width, height: 1000 })
    await story('pages-catalog--default', `theme:${mode};density:${mode === 'dark' ? 'compact' : 'comfortable'}`)
    await page.locator('.moe-catalog-demo').waitFor()
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, 'horizontal page overflow')
    await axe(`catalog ${width} ${mode}`)
    await page.screenshot({ path: path.join(output, `catalog-${width}-${mode}.png`), fullPage: true })
  }
  await page.setViewportSize({ width: 1440, height: 1000 })
  await story('pages-catalog--default')
  await page.getByRole('button', { name: '下一张' }).click()
  await page.getByRole('img', { name: '档案馆概念场景', exact: true }).waitFor()
  await page.getByRole('button', { name: '放大查看' }).click()
  const dialog = page.getByRole('dialog')
  await dialog.waitFor()
  await dialog.getByRole('img', { name: '档案馆概念场景', exact: true }).waitFor()
  await page.keyboard.press('ArrowRight')
  await dialog.getByRole('img', { name: '海岸概念场景', exact: true }).waitFor()
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'hidden' })
  await page.waitForFunction(() => document.activeElement?.textContent?.includes('放大查看'))
  await page.getByRole('button', { name: '显示剧透内容' }).click()
  await page.getByText('以下为终章讨论：记录者终于找到了星图的原作者。').waitFor()
  await page.getByRole('button', { name: '隐藏剧透内容' }).click()
  await page.getByRole('button', { name: '展开全文' }).click()
  assert.equal(await page.getByRole('button', { name: '收起', exact: true }).getAttribute('aria-expanded'), 'true')
  await page.getByRole('button', { name: '收起', exact: true }).click()
  results.push({ label: 'catalog interactions', passed: true })
  await story('media-carousel--single')
  assert.equal(await page.getByRole('button', { name: '上一张' }).isDisabled(), true)
  assert.equal(await page.getByRole('button', { name: '下一张' }).isDisabled(), true)
  await story('media-carousel--empty')
  await page.getByText('暂无图片').waitFor()
  assert.equal(await page.getByRole('button').count(), 0)
  await story('media-image--recovery')
  await page.getByRole('img', { name: '可恢复的封面 · 图片暂不可用', exact: true }).waitFor()
  await page.getByRole('button', { name: '重新加载封面' }).click()
  await page.getByRole('img', { name: '可恢复的封面', exact: true }).waitFor()
  await page.waitForFunction(() => document.querySelector('.moe-image img')?.naturalWidth > 0)
  await story('content-lineclamp--short')
  await page.getByText('简短的书籍介绍。').waitFor()
  assert.equal(await page.getByRole('button', { name: '展开全文' }).count(), 0)
  results.push({ label: 'empty/single gallery, image recovery, short synopsis', passed: true })

  for (const mode of ['light', 'dark']) for (const seed of ['#24796f', '#4169e1', '#8246af', '#bd651c', '#888888']) {
    await story('foundation-dynamic-theme--tone-matrix', `theme:${mode};seed:${seed}`)
    await page.locator('.moe-button').first().waitFor()
    await axe(`tones ${mode} ${seed}`)
  }
  await story('foundation-dynamic-theme--isolation')
  const child = page.getByTestId('theme-child')
  const before = await child.locator('.moe-button').first().evaluate(el => getComputedStyle(el).backgroundColor)
  await page.getByRole('button', { name: '切换种子色' }).click()
  await page.waitForFunction(color => getComputedStyle(document.querySelector('[data-testid="theme-child"] .moe-button')).backgroundColor !== color, before)
  const childColor = await child.locator('.moe-button').first().evaluate(el => getComputedStyle(el).getPropertyValue('--moe-primary'))
  await page.getByRole('button', { name: '打开嵌套弹窗' }).click()
  await page.getByRole('dialog').waitFor()
  assert.equal(await page.getByRole('dialog').evaluate(el => getComputedStyle(el).getPropertyValue('--moe-primary')), childColor)
  await page.getByRole('combobox').click()
  await page.getByRole('listbox').waitFor()
  assert.equal(await page.getByRole('listbox').evaluate(el => getComputedStyle(el).getPropertyValue('--moe-primary')), childColor)
  await page.keyboard.press('Escape')
  await page.locator('[role="listbox"]').waitFor({ state: 'detached' })
  await page.keyboard.press('Escape')
  await page.locator('.moe-dialog').waitFor({ state: 'detached' })
  await page.getByRole('button', { name: '打开嵌套弹窗' }).waitFor({ state: 'visible' })
  await page.getByRole('combobox', { name: '主题模式' }).selectOption('system')
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.waitForFunction(() => getComputedStyle(document.querySelector('[data-testid="theme-parent"]')).colorScheme === 'dark')
  results.push({ label: 'nested theme, portals, live seed and system mode', passed: true })

  for (const id of ['layouts-authshell--default', 'pages-authorization--consent', 'layouts-consolelayout--default', 'layouts-docslayout--default', 'layouts-profilelayout--default', 'content-markdowneditor--default']) {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 1000 })
      await story(id, `theme:${width === 390 ? 'dark' : 'light'};density:comfortable`)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, `${id} horizontal overflow`)
      await axe(`${id} ${width}`)
      await page.screenshot({ path: path.join(output, `${id}-${width}.png`), fullPage: true })
    }
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await story('foundation-dynamic-theme--tone-matrix', 'density:comfortable')
  const comfortable = await page.locator('.moe-button').first().evaluate(el => el.getBoundingClientRect().height)
  await story('foundation-dynamic-theme--tone-matrix', 'density:compact')
  const compact = await page.locator('.moe-button').first().evaluate(el => el.getBoundingClientRect().height)
  assert.ok(Math.abs(comfortable - 36) < .5 && Math.abs(compact - 30) < .5, `density heights: ${comfortable}, ${compact}`)
  assert.equal(await page.locator('.moe-button').first().evaluate(el => getComputedStyle(el).transitionDuration), '0s')
  results.push({ label: 'reduced motion', passed: true })
  const touch = await browser.newPage({ viewport: { width: 390, height: 900 }, isMobile: true, hasTouch: true })
  await touch.goto(`${origin}/sb/iframe.html?id=pages-catalog--default&viewMode=story&globals=density:compact`)
  await touch.locator('.moe-catalog-demo').waitFor()
  const targets = await touch.locator('.moe-button').evaluateAll(buttons => buttons.map(el => el.getBoundingClientRect().height))
  assert.ok(targets.every(height => height >= 44), `touch target heights: ${targets}`)
  const stage = touch.locator('.moe-carousel-stage')
  await stage.dispatchEvent('pointerdown', { pointerType: 'touch', pointerId: 1, clientX: 240, clientY: 150 })
  await stage.dispatchEvent('pointerup', { pointerType: 'touch', pointerId: 1, clientX: 80, clientY: 155 })
  await touch.getByRole('img', { name: '档案馆概念场景', exact: true }).waitFor()
  await touch.close()
  results.push({ label: 'coarse pointer targets and touch swipe in compact density', passed: true })
  await page.goto(new URL('../docs/component-picker.html', import.meta.url).href)
  for (const name of ['Input', 'Button']) {
    await page.locator('nav button').filter({ hasText: new RegExp(`^${name}(?:已有|本轮|类似|当前)`) }).click()
    const frame = page.frameLocator('#moe')
    if (name === 'Input') await frame.getByRole('textbox').first().waitFor()
    else await frame.getByRole('button', { name: '继续 · Continue' }).waitFor()
  }
  results.push({ label: 'file protocol picker switching', passed: true })
  await page.goto(new URL('../docs/compare-moe/moe.html?component=Catalog#Catalog', import.meta.url).href)
  await page.locator('.moe-catalog-demo').waitFor()
  results.push({ label: 'offline catalog preview', passed: true })
  assert.deepEqual(errors, [])
  console.log(`Browser acceptance passed: ${results.length} scenarios`)
} finally {
  await writeFile(path.join(output, 'report.json'), JSON.stringify({ results, errors }, null, 2))
  await browser.close()
  await new Promise(resolve => server.close(resolve))
}
