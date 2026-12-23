<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ label: string; items: { id: string; label: string; value: number }[]; max?: number }>()
const limit = computed(() => Math.max(1, props.max && Number.isFinite(props.max) ? props.max : props.items.reduce((sum, item) => sum + (Number.isFinite(item.value) ? Math.max(0, item.value) : 0), 0)))
const clamp = (value: number) => Number.isFinite(value) ? Math.max(0, Math.min(limit.value, value)) : 0
</script>
<template><fieldset class="moe-meter-group"><legend class="moe-label">{{ label }}</legend><div v-for="item in items" :key="item.id" class="moe-meter-row"><div class="moe-meter-head"><span>{{ item.label }}</span><span class="moe-meter-value">{{ clamp(item.value) }} / {{ limit }}</span></div><div class="moe-meter-track" aria-hidden="true"><span class="moe-meter-fill" :style="{ width: `${(clamp(item.value) / limit) * 100}%` }" /></div><meter class="sr-only" :value="clamp(item.value)" :max="limit" :min="0" :aria-label="item.label" /></div></fieldset></template>
