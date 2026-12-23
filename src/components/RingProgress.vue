<script setup lang="ts">
import { computed } from 'vue'
import type { MoeColor } from '../types'
const props = withDefaults(defineProps<{ label: string; value: number | null; max?: number; color?: MoeColor; size?: number }>(), { max: 100, color: 'primary', size: 80 })
const limit = computed(() => Number.isFinite(props.max) && props.max > 0 ? props.max : 100)
const progress = computed(() => props.value !== null && Number.isFinite(props.value) ? Math.max(0, Math.min(limit.value, props.value)) : undefined)
const percent = computed(() => progress.value === undefined ? undefined : Math.round(progress.value / limit.value * 100))
const dimension = computed(() => Number.isFinite(props.size) ? Math.max(32, Math.min(320, props.size)) : 80)
</script>
<template><span class="moe-ring-progress" :class="`moe-tone-${color}`" role="progressbar" :aria-label="label" :aria-valuenow="progress" :aria-valuemin="0" :aria-valuemax="limit" :style="{ width: dimension + 'px', height: dimension + 'px' }"><svg viewBox="0 0 100 100" aria-hidden="true" :class="{ 'moe-ring-indeterminate': progress === undefined }"><circle cx="50" cy="50" r="42" class="moe-ring-track" /><circle cx="50" cy="50" r="42" class="moe-ring-fill" :stroke-dasharray="263.9" :stroke-dashoffset="263.9 * (1 - (percent ?? 25) / 100)" /></svg><span v-if="percent !== undefined" aria-hidden="true">{{ percent }}%</span></span></template>
