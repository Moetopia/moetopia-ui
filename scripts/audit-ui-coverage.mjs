import fs from 'node:fs'
import * as Reka from 'reka-ui'

const parts = JSON.parse(fs.readFileSync('docs/reka-primitives.json', 'utf8'))
const runtime = Object.keys(Reka).filter(name => /^[A-Z]/.test(name) && Reka[name] && typeof Reka[name] === 'object' && ('setup' in Reka[name] || 'render' in Reka[name]))
const missingParts = runtime.filter(name => !parts.components.some(part => part.upstream === name))
if (missingParts.length) throw Error(`Uncovered Reka components: ${missingParts.join(', ')}`)
const publicSource = fs.readFileSync('src/primitives/public.ts', 'utf8')
const missingExports = parts.components.filter(part => !publicSource.includes(part.mainExport)).map(part => part.mainExport)
if (missingExports.length) throw Error(`Unexported Moe primitives: ${missingExports.join(', ')}`)
const families = [...fs.readFileSync('node_modules/reka-ui/src/index.ts', 'utf8').matchAll(/export \* from '\.\/(\w+)'/g)].map(match => match[1])
console.log(`Coverage: ${runtime.length}/${runtime.length} Reka parts exported across ${families.length} families`)
