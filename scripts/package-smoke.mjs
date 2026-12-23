import { build } from 'vite'
import vue from '@vitejs/plugin-vue'
import assert from 'node:assert/strict'
import path from 'node:path'
const result = await build({
  configFile: false,
  plugins: [vue()],
  build: { write: false, lib: { entry: path.resolve('tests/fixtures/button-entry.ts'), formats: ['es'] }, minify: true, rollupOptions: { external: ['vue'] } },
})
const chunks = (Array.isArray(result) ? result : [result]).flatMap(result => result.output).filter(output => output.type === 'chunk')
const bytes = chunks.reduce((sum, chunk) => sum + Buffer.byteLength(chunk.code), 0)
assert.ok(bytes < 16000, `Button-only import retained unrelated components: ${bytes} bytes`)
console.log(`Button-only consumer: ${bytes} bytes, Vue external`)
