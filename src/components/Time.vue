<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{ value: string | number | Date; locale?: string; options?: Intl.DateTimeFormatOptions; fallback?: string }>(), { locale: 'zh-CN', fallback: '—' })
const date = computed(() => new Date(props.value))
const valid = computed(() => Number.isFinite(date.value.getTime()))
const text = computed(() => { try { return valid.value ? new Intl.DateTimeFormat(props.locale, props.options).format(date.value) : props.fallback } catch { return props.fallback } })
</script>
<template><time :datetime="valid ? date.toISOString() : undefined"><slot :text="text">{{ text }}</slot></time></template>
