import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createMoeTheme, serializeMoeTheme } from '../src/theme.ts'

test('deterministic light and dark themes with normalized seeds', () => {
  assert.deepEqual(createMoeTheme({ seed: '#abc' }), createMoeTheme({ seed: '#aabbcc' }))
  const theme = createMoeTheme({ seed: '#24796f' })
  assert.notEqual(theme.light['--moe-primary'], theme.dark['--moe-primary'])
  assert.match(serializeMoeTheme(theme), /data-theme="dark"/)
})
test('semantic seeds and explicit roles remain independent', () => {
  const a = createMoeTheme({ seed: '#24796f' })
  const b = createMoeTheme({ seed: '#24796f', semanticSeeds: { success: '#0000ff' }, overrides: { light: { primary: '#112233' } } })
  assert.equal(b.light['--moe-primary'], '#112233')
  assert.equal(a.light['--moe-warning'], b.light['--moe-warning'])
  assert.notEqual(a.light['--moe-success'], b.light['--moe-success'])
  assert.throws(() => createMoeTheme({ seed: 'red' }))
  assert.throws(() => createMoeTheme({ seed: '#123', overrides: { light: { unknown: '#112233' } } }))
})
