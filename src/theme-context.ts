import { computed, inject, type ComputedRef, type InjectionKey } from 'vue'
import type { MoeDensity } from './theme'
export interface MoeThemeContext { variables: Record<string, string>; mode?: 'light' | 'dark'; density?: MoeDensity }
export const moeThemeKey: InjectionKey<ComputedRef<MoeThemeContext>> = Symbol('moe-theme')
export function useMoeTheme() { return inject(moeThemeKey, computed<MoeThemeContext>(() => ({ variables: {} }))) }
export function useMoeThemeAttributes() {
  const context = useMoeTheme()
  return computed(() => ({ style: context.value.variables, 'data-theme': context.value.mode, 'data-density': context.value.density }))
}
