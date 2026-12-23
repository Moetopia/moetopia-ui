import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createMoeTheme, serializeMoeTheme } from '../src/theme.ts'
import { readFileSync } from 'node:fs'

test('deterministic light and dark themes with normalized seeds', () => {
  assert.deepEqual(createMoeTheme({ seed: '#abc' }), createMoeTheme({ seed: '#aabbcc' }))
  const theme = createMoeTheme({ seed: '#24796f' })
  assert.notEqual(theme.light['--moe-primary'], theme.dark['--moe-primary'])
  assert.match(serializeMoeTheme(theme), /data-theme="dark"/)
})

test('static default CSS remains reproducible and custom selectors work', () => {
  const theme = createMoeTheme({ seed: '#24796f' })
  assert.equal(readFileSync(new URL('../src/styles/theme-default.css', import.meta.url), 'utf8').replaceAll('\r\n', '\n'), serializeMoeTheme(theme) + '\n')
  assert.match(serializeMoeTheme(theme, { lightSelector: '.preview', darkSelector: '.preview.dark' }), /^\.preview \{/)
})

function luminance(hex) {
  const rgb = hex.slice(1).match(/../g).map(value => parseInt(value, 16) / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4)
  return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722
}
function contrast(a, b) { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05) }
test('generated reading and semantic foreground pairs meet normal text contrast', () => {
  for (const seed of ['#24796f', '#39c5bb', '#f46685', '#3b82f6', '#4169e1', '#8246af', '#bd651c', '#888888']) {
    for (const [mode, roles] of Object.entries(createMoeTheme({ seed }))) {
      for (const pair of [['foreground', 'background'], ['muted', 'surface'], ['on-primary', 'primary'], ['primary-ink', 'accent'], ...['success', 'warning', 'danger', 'info', 'secondary'].flatMap(tone => [[`on-${tone}`, tone], [`${tone}-ink`, `${tone}-soft`]])]) {
        assert.ok(contrast(roles[`--moe-${pair[0]}`], roles[`--moe-${pair[1]}`]) >= 4.5, `${seed} ${mode} ${pair}`)
      }
    }
  }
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
