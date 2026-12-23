import { computed, inject, type ComputedRef, type InjectionKey } from 'vue'
import type { MoeDensity, MoePattern, MoeTheme } from './theme'
import { createMoeTheme } from './theme'
export const defaultMoeTheme = /* @__PURE__ */ createMoeTheme({ seed: '#24796f' })
export interface MoeThemeContext { variables: Record<string, string>; theme?: MoeTheme; mode?: 'light' | 'dark'; density?: MoeDensity; pattern?: MoePattern }
export const moeThemeKey: InjectionKey<ComputedRef<MoeThemeContext>> = Symbol('moe-theme')
export function useMoeTheme() { return inject(moeThemeKey, computed<MoeThemeContext>(() => ({ variables: {} }))) }
export function useMoeThemeAttributes() {
  const context = useMoeTheme()
  return computed(() => ({ style: context.value.variables, 'data-theme': context.value.mode, 'data-density': context.value.density, 'data-pattern': context.value.pattern }))
}
