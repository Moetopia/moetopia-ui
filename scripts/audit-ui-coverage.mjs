import fs from 'node:fs'
import * as Reka from 'reka-ui'

const parts = JSON.parse(fs.readFileSync('docs/reka-primitives.json', 'utf8'))
const runtime = Object.keys(Reka).filter(name => /^[A-Z]/.test(name) && Reka[name] && typeof Reka[name] === 'object' && ('setup' in Reka[name] || 'render' in Reka[name]))
const missingParts = runtime.filter(name => !parts.components.some(part => part.upstream === name))
if (missingParts.length) throw Error(`Uncovered Reka components: ${missingParts.join(', ')}`)
const sources = ['src/index.ts', 'src/foundations.ts', 'src/primitives/public.ts'].map(file => fs.readFileSync(file, 'utf8')).join('\n')
const available = new Set([...sources.matchAll(/\bMoe[A-Z]\w*/g)].map(match => match[0]))
const aliases = { IconButton: 'MoeButton', CloseButton: 'MoeButton' }
const rows = JSON.parse(fs.readFileSync('docs/component-candidates.json', 'utf8'))
const hina = rows.filter(row => row.source !== 'Reka UI').map(row => ({ name: row.name, export: available.has('Moe' + row.name) ? 'Moe' + row.name : aliases[row.name], mode: available.has('Moe' + row.name) ? 'Moe API' : 'existing iconOnly variant' }))
const missingHina = hina.filter(row => !row.export)
if (missingHina.length) throw Error(`Uncovered Hina entries: ${missingHina.map(row => row.name).join(', ')}`)
const families = [...fs.readFileSync('node_modules/reka-ui/src/index.ts', 'utf8').matchAll(/export \* from '\.\/(\w+)'/g)].map(match => match[1])
const report = {
  rekaVersion: parts.version,
  rekaComponents: parts.components.length,
  rekaFamilies: families.map(family => ({ family, exports: parts.components.filter(part => part.upstream.startsWith(family)).map(part => part.mainExport) })),
  hinaEntries: hina,
  missingParts,
  missingHina,
  note: 'Coverage means a public Moe composition or convenience API. It does not assert identical Hina props, implementation or advanced features. Existing Moe contracts take priority.',
}
fs.writeFileSync('docs/ui-coverage.json', JSON.stringify(report, null, 2) + '\n')
console.log(`Coverage: ${runtime.length}/${runtime.length} Reka parts, ${hina.length}/${hina.length} Hina entries; ${families.length} Reka families`)
