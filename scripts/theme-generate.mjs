import { writeFileSync } from 'node:fs'
import { createMoeTheme, serializeMoeTheme } from '../src/theme.ts'
writeFileSync(new URL('../src/styles/theme-default.css', import.meta.url), serializeMoeTheme(createMoeTheme({ seed: '#24796f' })) + '\n')
