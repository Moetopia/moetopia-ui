import { argbFromHex, hexFromArgb, Hct, SchemeTonalSpot } from '@material/material-color-utilities'

export type MoeThemeMode = 'light' | 'dark' | 'system'
export type MoeDensity = 'comfortable' | 'compact'
export interface MoeThemeOptions { seed: string; secondarySeed?: string; neutralSeed?: string; semanticSeeds?: Partial<Record<'success' | 'warning' | 'danger' | 'info', string>>; overrides?: Partial<Record<'light' | 'dark', Record<string, string>>> }
export interface MoeTheme { light: Record<string, string>; dark: Record<string, string> }
export interface MoeThemeSerializeOptions { lightSelector?: string; darkSelector?: string }

export function createMoeTheme({ seed, secondarySeed, neutralSeed, semanticSeeds, overrides }: MoeThemeOptions): MoeTheme {
  if (!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(seed)) throw new Error('Invalid theme seed')
  const normalized = seed.length === 4 ? '#' + [...seed.slice(1)].map(c => c + c).join('') : seed
  const make = (dark: boolean): Record<string, string> => {
    const s = new SchemeTonalSpot(Hct.fromInt(argbFromHex(normalized)), dark, 0)
    return {
      ...Object.fromEntries(Object.entries({ background: s.background, surface: dark ? s.surfaceContainerLow : s.surfaceContainerLowest, 'surface-raised': s.surfaceContainer, inset: s.surfaceContainerHigh, foreground: s.onSurface, muted: s.onSurfaceVariant, disabled: s.outline, line: s.outlineVariant, 'line-strong': s.outline, primary: s.primary, 'primary-hover': s.primary, 'primary-ink': s.primary, 'on-primary': s.onPrimary, accent: s.primaryContainer, 'on-accent': s.onPrimaryContainer, focus: s.primary, input: dark ? s.surfaceContainerLow : s.surfaceContainerLowest, secondary: s.secondary, 'secondary-soft': s.secondaryContainer, 'on-secondary': s.onSecondary, 'secondary-ink': s.onSecondaryContainer, 'neutral-action': s.onSurface, 'on-neutral': s.surface, 'switch-thumb': s.onPrimary }).map(([key, value]) => [`--moe-${key}`, hexFromArgb(value)])),
      '--moe-overlay': dark ? '#00000099' : '#00000052',
      '--moe-shadow-popup': dark ? '0 8px 32px #00000066' : '0 2px 6px #00000008, 0 12px 32px -8px #00000026',
      '--moe-shadow-tab': dark ? '0 1px 4px #00000066' : '0 1px 3px #00000014',
    }
  }
  const theme = { light: make(false), dark: make(true) }
  for (const mode of ['light', 'dark'] as const) {
    const roles = theme[mode]
    for (const [tone, color] of Object.entries({ success: '#19764c', warning: '#8c5b00', danger: '#b32a4b', info: '#446b98', ...semanticSeeds })) {
      const generated = createMoeThemeBase(color, mode === 'dark')
      roles[`--moe-${tone}`] = generated.primary
      roles[`--moe-${tone}-soft`] = generated.soft
      roles[`--moe-${tone}-ink`] = generated.ink
      roles[`--moe-on-${tone}`] = generated.on
    }
    if (secondarySeed) {
      const generated = createMoeThemeBase(secondarySeed, mode === 'dark')
      roles['--moe-secondary'] = generated.primary
      roles['--moe-secondary-soft'] = generated.soft
      roles['--moe-secondary-ink'] = generated.ink
      roles['--moe-on-secondary'] = generated.on
    }
    if (neutralSeed) {
      const neutral = createMoeTheme({ seed: neutralSeed })[mode]
      for (const key of ['background', 'surface', 'surface-raised', 'inset', 'foreground', 'muted', 'disabled', 'line', 'line-strong', 'input', 'neutral-action', 'on-neutral']) roles[`--moe-${key}`] = neutral[`--moe-${key}`]!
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
  return { primary: hexFromArgb(s.primary), soft: hexFromArgb(s.primaryContainer), on: hexFromArgb(s.onPrimary), ink: hexFromArgb(s.onPrimaryContainer) }
}

export function getMoeThemeVariables(theme: MoeTheme, mode: 'light' | 'dark') { return { ...theme[mode] } }
export function serializeMoeTheme(theme: MoeTheme, options: MoeThemeSerializeOptions = {}): string {
  return Object.entries(theme).map(([mode, variables]) => `${mode === 'light' ? options.lightSelector ?? ':root' : options.darkSelector ?? ':root[data-theme="dark"]'} {\n${Object.entries(variables).map(([key, value]) => `  ${key}: ${value};`).join('\n')}\n}`).join('\n')
}
