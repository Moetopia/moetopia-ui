import fs from 'node:fs'

const rows = JSON.parse(fs.readFileSync('docs/component-candidates.json', 'utf8'))
const names = [...fs.readFileSync('src/components/Complete.stories.ts', 'utf8').matchAll(/export const (\w+) =/g)].map(match => match[1])
for (const row of rows) {
  if (names.includes(row.name)) row.previewRecipe = row.name
  else {
    const family = names.filter(name => row.name.startsWith(name) && /^[A-Z]/.test(row.name.slice(name.length))).sort((a, b) => b.length - a.length)[0]
    if (family) row.previewRecipe = family
    else {
      delete row.previewRecipe
      if (typeof row.note === 'string') row.note = row.note.replace(/\s*此项展示\s+\w+\s+组件族的真实组合示例。$/, '')
    }
  }
  row.apiStyle = fs.existsSync(`src/components/${row.moe}.vue`) ? '高层组件' : row.previewRecipe && names.includes(row.name) ? 'Moe 组件或组合示例' : '组合部件 / 已有接口'
}
fs.writeFileSync('docs/component-candidates.json', JSON.stringify(rows, null, 2) + '\n')
let source = fs.readFileSync('tools/component-compare/moe.js', 'utf8')
const mapping = rows.filter(row => row.previewRecipe).map(row => `${JSON.stringify(row.id)}:{default:CompleteDemo.default,Default:CompleteDemo.${row.previewRecipe}}`).join(',')
source = source.replace(/;Object\.assign\(stories,\{[^;]+\}\);const aliases=/, `;Object.assign(stories,{${mapping}});const aliases=`)
if (!source.includes('ExpandedDemo')) source = `import ExpandedDemo from '../../src/story-fixtures/ExpandedShowcase.vue';\n` + source.replace('Catalog:CatalogDemo,', 'Catalog:CatalogDemo,Expanded:{default:{component:ExpandedDemo},Default:{}},')
fs.writeFileSync('tools/component-compare/moe.js', source)
let html = fs.readFileSync('docs/component-picker.html', 'utf8').replace(/const rows=\[.*?\];const \$=/s, 'const rows=' + JSON.stringify(rows) + ';const $=')
html = html.replace("r.status+'。'", "r.status+' · '+(r.apiStyle||'Moe 接口')+'。'")
if (!html.includes('component=Expanded')) html = html.replace('作品资料页组合预览</a>', '作品资料页组合预览</a> <a href="compare-moe/moe.html?component=Expanded#Expanded" target="_blank" rel="noopener">扩展组件工作台</a>')
fs.writeFileSync('docs/component-picker.html', html)
console.log(`Updated ${rows.length} comparison entries`)
