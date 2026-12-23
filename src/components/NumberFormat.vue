<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{ value: number | bigint | null; locale?: string; options?: Intl.NumberFormatOptions; fallback?: string }>(), { locale: 'zh-CN', fallback: '—' })
const text = computed(() => { try { return props.value === null || typeof props.value === 'number' && !Number.isFinite(props.value) ? props.fallback : new Intl.NumberFormat(props.locale, props.options).format(props.value) } catch { return props.fallback } })
</script>
<template><span class="moe-number-format"><slot :text="text">{{ text }}</slot></span></template>
