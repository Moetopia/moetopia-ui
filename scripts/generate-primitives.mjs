import fs from 'node:fs'
import * as Reka from 'reka-ui'

const names = Object.keys(Reka).filter(name => /^[A-Z]/.test(name) && Reka[name] && typeof Reka[name] === 'object' && ('setup' in Reka[name] || 'render' in Reka[name])).sort()
const version = JSON.parse(fs.readFileSync('node_modules/reka-ui/package.json', 'utf8')).version
const existing = new Set([...fs.readFileSync('src/index.ts', 'utf8').matchAll(/(?:as |const |function )(Moe\w+)/g)].map(match => match[1]))
fs.mkdirSync('src/primitives', { recursive: true })
const helpers = Object.keys(Reka).filter(name => /^[a-z]/.test(name) && typeof Reka[name] === 'function').sort()
fs.writeFileSync('src/primitives/index.ts', `import * as Reka from 'reka-ui'\nimport { styledPrimitive } from './styled'\n\n` + names.map(name => `export const Moe${name} = /* @__PURE__ */ styledPrimitive(Reka.${name}, '${name}')`).join('\n') + `\nexport { ${helpers.join(', ')} } from 'reka-ui'\nexport type * from 'reka-ui'\n`)
fs.writeFileSync('src/primitives/public.ts', names.map(name => `export { Moe${name}${existing.has('Moe' + name) ? ' as MoePrimitive' + name : ''} } from './index'`).join('\n') + '\n')
fs.writeFileSync('docs/reka-primitives.json', JSON.stringify({ version, components: names.map(name => ({ upstream: name, export: 'Moe' + name, mainExport: existing.has('Moe' + name) ? 'MoePrimitive' + name : 'Moe' + name })) }, null, 2) + '\n')
console.log(`Generated ${names.length} styled Reka parts`)
