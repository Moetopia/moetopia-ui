import { writeFileSync } from 'node:fs'
import { createMoeTheme, serializeMoeTheme } from '../src/theme.ts'
writeFileSync(new URL('../src/theme-default.css', import.meta.url), serializeMoeTheme(createMoeTheme({seed:'#24796f'})).replaceAll(':root', ':root:root') + '\n')
