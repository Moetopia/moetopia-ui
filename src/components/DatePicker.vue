<script setup lang="ts">
import { ref } from 'vue'
import type { DateValue } from 'reka-ui'
import Calendar from './Calendar.vue'
import Popover from './Popover.vue'
defineProps<{ label: string; disabled?: boolean; placeholder?: string }>()
const value = defineModel<DateValue>()
const open = ref(false)
function select(date: DateValue | DateValue[] | undefined) { value.value = Array.isArray(date) ? date[0] : date; open.value = false }
</script>
<template><div class="moe-field"><span class="moe-label">{{ label }}</span><Popover v-model:open="open" :label="label" align="start"><template #trigger><button type="button" class="moe-picker-trigger moe-control moe-focus moe-disabled" :disabled="disabled" :aria-label="label"><span :class="{ 'moe-picker-placeholder': !value }">{{ value?.toString() ?? placeholder ?? label }}</span><svg viewBox="0 0 24 24" class="size-4 shrink-0 text-muted" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg></button></template><Calendar :model-value="value" :label="label" :disabled="disabled" @update:model-value="select" /></Popover></div></template>
