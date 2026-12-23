import { argbFromHex, hexFromArgb, Hct, SchemeTonalSpot } from '@material/material-color-utilities'

export type MoeThemeMode = 'light' | 'dark' | 'system'
export type MoeDensity = 'comfortable' | 'compact'
export type MoePattern = 'none' | 'dots'
export interface MoeThemeOptions { seed: string; secondarySeed?: string; neutralSeed?: string; semanticSeeds?: Partial<Record<'success' | 'warning' | 'danger' | 'info', string>>; overrides?: Partial<Record<'light' | 'dark', Record<string, string>>> }
export interface MoeTheme { light: Record<string, string>; dark: Record<string, string> }
export interface MoeThemeSerializeOptions { lightSelector?: string; darkSelector?: string }

const matteNeutrals = {
  light: {
    background: '#f6f7f9',
    surface: '#ffffff',
    'surface-raised': '#f1f2f5',
    inset: '#e6e8ef',
    foreground: '#14161a',
    muted: '#5b6170',
    disabled: '#8f96a6',
    line: '#e4e6ec',
    'line-strong': '#cfd3de',
    input: '#ffffff',
    'neutral-action': '#14161a',
    'on-neutral': '#ffffff',
  },
  dark: {
    background: '#0c0d12',
    surface: '#14151c',
    'surface-raised': '#1b1d26',
    inset: '#242734',
    foreground: '#f3f4f6',
    muted: '#989dad',
    disabled: '#64697a',
    line: '#272936',
    'line-strong': '#373b4d',
    input: '#181a22',
    'neutral-action': '#f3f4f6',
    'on-neutral': '#0c0d12',
  },
} as const

function normalizeSeed(seed: string): string {
  if (!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(seed)) throw new Error('Invalid theme seed')
  return seed.length === 4 ? '#' + [...seed.slice(1)].map(c => c + c).join('') : seed
}

// Keep soft containers low-chroma so vivid seeds never overpower artwork or covers.
function softPair(seed: string, dark: boolean) {
  const hct = Hct.fromInt(argbFromHex(normalizeSeed(seed)))
  const chroma = Math.min(hct.chroma, 22)
  return {
    soft: hexFromArgb(Hct.from(hct.hue, chroma, dark ? 19 : 93).toInt()),
    ink: hexFromArgb(Hct.from(hct.hue, Math.min(hct.chroma, 38), dark ? 86 : 24).toInt()),
  }
}

function tonePalette(seed: string, dark: boolean) {
  const s = new SchemeTonalSpot(Hct.fromInt(argbFromHex(normalizeSeed(seed))), dark, 0)
  const { soft, ink } = softPair(seed, dark)
  return { primary: hexFromArgb(s.primary), on: hexFromArgb(s.onPrimary), soft, ink }
}

export function createMoeTheme({ seed, secondarySeed, neutralSeed, semanticSeeds, overrides }: MoeThemeOptions): MoeTheme {
  const normalized = normalizeSeed(seed)
  const make = (dark: boolean): Record<string, string> => {
    const modeKey = dark ? 'dark' : 'light'
    const s = new SchemeTonalSpot(Hct.fromInt(argbFromHex(normalized)), dark, 0)
    const accent = softPair(normalized, dark)
    const secondary = secondarySeed ? tonePalette(secondarySeed, dark) : {
      primary: hexFromArgb(s.secondary),
      on: hexFromArgb(s.onSecondary),
      ...softPair(hexFromArgb(s.secondary), dark),
    }
    const neutral = matteNeutrals[modeKey]
    const roles: Record<string, string> = {
      ...Object.fromEntries(Object.entries(neutral).map(([key, value]) => [`--moe-${key}`, value])),
      '--moe-primary': hexFromArgb(s.primary),
      '--moe-primary-hover': hexFromArgb(s.primary),
      '--moe-primary-ink': accent.ink,
      '--moe-on-primary': hexFromArgb(s.onPrimary),
      '--moe-accent': accent.soft,
      '--moe-on-accent': accent.ink,
      '--moe-focus': hexFromArgb(s.primary),
      '--moe-secondary': secondary.primary,
      '--moe-secondary-soft': secondary.soft,
      '--moe-secondary-ink': secondary.ink,
      '--moe-on-secondary': secondary.on,
      '--moe-switch-thumb': '#ffffff',
      '--moe-overlay': dark ? '#06070acc' : '#0c0d1266',
      '--moe-shadow-popup': dark ? '0 18px 48px #0000008f' : '0 2px 6px #0c0d120a, 0 16px 38px -10px #0c0d1226',
      '--moe-shadow-tab': dark ? '0 1px 4px #00000073' : '0 1px 3px #0c0d1214',
    }
    if (neutralSeed) {
      const n = new SchemeTonalSpot(Hct.fromInt(argbFromHex(normalizeSeed(neutralSeed))), dark, 0)
      const mapped = {
        background: n.background,
        surface: dark ? n.surfaceContainerLow : n.surfaceContainerLowest,
        'surface-raised': n.surfaceContainer,
        inset: n.surfaceContainerHigh,
        foreground: n.onSurface,
        muted: n.onSurfaceVariant,
        disabled: n.outline,
        line: n.outlineVariant,
        'line-strong': n.outline,
        input: dark ? n.surfaceContainerLow : n.surfaceContainerLowest,
        'neutral-action': n.onSurface,
        'on-neutral': n.surface,
      }
      for (const [key, value] of Object.entries(mapped)) roles[`--moe-${key}`] = hexFromArgb(value)
    }
    return roles
  }
  const theme = { light: make(false), dark: make(true) }
  for (const mode of ['light', 'dark'] as const) {
    const roles = theme[mode]
    for (const [tone, color] of Object.entries({ success: '#19764c', warning: '#8c5b00', danger: '#b32a4b', info: '#446b98', ...semanticSeeds })) {
      const generated = tonePalette(color, mode === 'dark')
      roles[`--moe-${tone}`] = generated.primary
      roles[`--moe-${tone}-soft`] = generated.soft
      roles[`--moe-${tone}-ink`] = generated.ink
      roles[`--moe-on-${tone}`] = generated.on
    }
    for (const [key, value] of Object.entries(overrides?.[mode] ?? {})) {
      const name = key.startsWith('--moe-') ? key : `--moe-${key}`
      if (!(name in roles) || !/^#[\da-f]{6}$/i.test(value)) throw new Error(`Invalid theme override: ${key}`)
      roles[name] = value
    }
  }
  return theme
}

export function getMoeThemeVariables(theme: MoeTheme, mode: 'light' | 'dark') { return { ...theme[mode] } }
export function serializeMoeTheme(theme: MoeTheme, options: MoeThemeSerializeOptions = {}): string {
  return Object.entries(theme).map(([mode, variables]) => `${mode === 'light' ? options.lightSelector ?? ':root' : options.darkSelector ?? ':root[data-theme="dark"]'} {\n${Object.entries(variables).map(([key, value]) => `  ${key}: ${value};`).join('\n')}\n}`).join('\n')
}
