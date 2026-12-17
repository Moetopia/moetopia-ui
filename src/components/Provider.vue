<script setup lang="ts">
import { ConfigProvider } from 'reka-ui'
import { computed, onMounted, onUnmounted, provide, ref } from 'vue'
import type { MoeTheme, MoeThemeMode, MoeDensity } from '../theme'
import { moeThemeKey, useMoeTheme } from '../theme-context'
const props = withDefaults(defineProps<{ locale?: string; theme?: MoeTheme; mode?: MoeThemeMode; density?: MoeDensity }>(), { locale: 'zh-CN' })
const parent = useMoeTheme()
const systemDark = ref(false)
let media: MediaQueryList | undefined
const update = () => { systemDark.value = media?.matches ?? false }
onMounted(() => { media = window.matchMedia('(prefers-color-scheme: dark)'); update(); media.addEventListener('change', update) })
onUnmounted(() => media?.removeEventListener('change', update))
const context = computed(() => {
  const mode = props.mode === 'system' ? systemDark.value ? 'dark' as const : 'light' as const : props.mode ?? parent.value.mode
  return { mode, density: props.density ?? parent.value.density, variables: props.theme ? props.theme[mode ?? 'light'] : parent.value.variables }
})
provide(moeThemeKey, context)
</script>
<template><ConfigProvider :locale="locale" :scroll-body="{ padding: 0, margin: 0 }"><div style="display: contents" :style="context.variables" :data-theme="context.mode" :data-density="context.density"><slot /></div></ConfigProvider></template>
