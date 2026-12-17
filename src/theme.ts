import { argbFromHex, hexFromArgb, Hct, SchemeTonalSpot } from '@material/material-color-utilities'

export type MoeThemeMode = 'light' | 'dark' | 'system'
export type MoeDensity = 'comfortable' | 'compact'
export interface MoeThemeOptions { seed: string; secondarySeed?: string; neutralSeed?: string; semanticSeeds?: Partial<Record<'success' | 'warning' | 'danger' | 'info', string>>; overrides?: Partial<Record<'light' | 'dark', Record<string, string>>> }
export interface MoeTheme { light: Record<string, string>; dark: Record<string, string> }

export function createMoeTheme({ seed, secondarySeed, neutralSeed, semanticSeeds, overrides }: MoeThemeOptions): MoeTheme {
  if (!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(seed)) throw new Error('Invalid theme seed')
  const normalized = seed.length === 4 ? '#' + [...seed.slice(1)].map(c => c + c).join('') : seed
  const make = (dark: boolean) => {
    const s = new SchemeTonalSpot(Hct.fromInt(argbFromHex(normalized)), dark, 0)
    return Object.fromEntries(Object.entries({ background: s.background, surface: s.surface, 'surface-raised': s.surfaceContainer, foreground: s.onSurface, muted: s.onSurfaceVariant, line: s.outlineVariant, primary: s.primary, 'primary-hover': s.primary, 'primary-ink': s.primary, 'on-primary': s.onPrimary, accent: s.primaryContainer, focus: s.primary, input: s.surface, secondary: s.secondary, 'secondary-soft': s.secondaryContainer, 'on-secondary': s.onSecondary, danger: s.error, 'danger-soft': s.errorContainer, 'on-danger': s.onError }).map(([key, value]) => [`--moe-${key}`, hexFromArgb(value)]))
  }
  const theme = { light: make(false), dark: make(true) }
  for (const mode of ['light', 'dark'] as const) {
    const roles = theme[mode]
    for (const [tone, color] of Object.entries({ success: '#19764c', warning: '#8c5b00', danger: '#b32a4b', info: '#446b98', ...semanticSeeds })) {
      const generated = createMoeThemeBase(color, mode === 'dark')
      roles[`--moe-${tone}`] = generated.primary
      roles[`--moe-${tone}-soft`] = generated.soft
      roles[`--moe-on-${tone}`] = generated.on
    }
    if (secondarySeed) {
      const generated = createMoeThemeBase(secondarySeed, mode === 'dark')
      roles['--moe-secondary'] = generated.primary
      roles['--moe-secondary-soft'] = generated.soft
      roles['--moe-on-secondary'] = generated.on
    }
    if (neutralSeed) {
      const neutral = createMoeTheme({ seed: neutralSeed })[mode]
      for (const key of ['background', 'surface', 'surface-raised', 'foreground', 'muted', 'line', 'input']) roles[`--moe-${key}`] = neutral[`--moe-${key}`]!
    }
    for (const [key, value] of Object.entries(overrides?.[mode] ?? {})) {
      const name = key.startsWith('--moe-') ? key : `--moe-${key}`
      if (!(name in roles) || !/^#[\da-f]{6}$/i.test(value)) throw new Error(`Invalid theme override: ${key}`)
      roles[name] = value
    }
  }
  return theme
}

function createMoeThemeBase(seed: string, dark: boolean) {
  if (!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(seed)) throw new Error('Invalid theme seed')
  const normalized = seed.length === 4 ? '#' + [...seed.slice(1)].map(c => c + c).join('') : seed
  const s = new SchemeTonalSpot(Hct.fromInt(argbFromHex(normalized)), dark, 0)
  return { primary: hexFromArgb(s.primary), soft: hexFromArgb(s.primaryContainer), on: hexFromArgb(s.onPrimary) }
}

export function getMoeThemeVariables(theme: MoeTheme, mode: 'light' | 'dark') { return { ...theme[mode] } }
export function serializeMoeTheme(theme: MoeTheme): string {
  return Object.entries(theme).map(([mode, variables]) => `${mode === 'light' ? ':root' : ':root[data-theme="dark"]'} {\n${Object.entries(variables).map(([key, value]) => `  ${key}: ${value};`).join('\n')}\n}`).join('\n')
}
