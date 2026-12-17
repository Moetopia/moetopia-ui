<script setup lang="ts">
import { ConfigProvider } from 'reka-ui'
import { computed, onMounted, onUnmounted, provide, ref, watch } from 'vue'
import type { MoeTheme, MoeThemeMode, MoeDensity } from '../theme'
import { defaultMoeTheme, moeThemeKey, useMoeTheme } from '../theme-context'
const props = withDefaults(defineProps<{ locale?: string; theme?: MoeTheme; mode?: MoeThemeMode; density?: MoeDensity }>(), { locale: 'zh-CN' })
const parent = useMoeTheme()
const systemDark = ref(false)
const rootMode = ref<'light' | 'dark'>('light')
let media: MediaQueryList | undefined
let observer: MutationObserver | undefined
const update = () => { systemDark.value = media?.matches ?? false }
onMounted(() => {
  const sync = () => { rootMode.value = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light' }
  sync()
  observer = new MutationObserver(sync)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  watch(() => props.mode, mode => {
    media?.removeEventListener('change', update)
    media = undefined
    if (mode === 'system') { media = window.matchMedia('(prefers-color-scheme: dark)'); update(); media.addEventListener('change', update) }
  }, { immediate: true })
})
onUnmounted(() => { media?.removeEventListener('change', update); observer?.disconnect() })
const context = computed(() => {
  const mode = props.mode === 'system' ? systemDark.value ? 'dark' as const : 'light' as const : props.mode ?? parent.value.mode ?? rootMode.value
  const theme = props.theme ?? parent.value.theme
  const variables = theme ? theme[mode] : props.mode ? defaultMoeTheme[mode] : parent.value.variables
  return { mode, theme, density: props.density ?? parent.value.density, variables: { ...variables, 'color-scheme': mode } }
})
provide(moeThemeKey, context)
</script>
<template><ConfigProvider :locale="locale" :scroll-body="{ padding: 0, margin: 0 }"><div style="display: contents" :style="context.variables" :data-theme="context.mode" :data-density="context.density"><slot /></div></ConfigProvider></template>
