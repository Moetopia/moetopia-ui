<script setup lang="ts">
import type { DateRange } from 'reka-ui'
import RangeCalendar from './RangeCalendar.vue'
import Popover from './Popover.vue'
defineProps<{ label: string; disabled?: boolean; placeholder?: string }>()
const value = defineModel<DateRange>({ default: () => ({ start: undefined, end: undefined }) })
</script>
<template><div class="moe-field"><span class="moe-label">{{ label }}</span><Popover :label="label" align="start"><template #trigger><button type="button" class="moe-picker-trigger moe-control moe-focus moe-disabled" :disabled="disabled" :aria-label="label"><span :class="{ 'moe-picker-placeholder': !value.start }">{{ value.start ? `${value.start.toString()}${value.end ? ' — ' + value.end.toString() : ''}` : placeholder ?? label }}</span><svg viewBox="0 0 24 24" class="size-4 shrink-0 text-muted" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg></button></template><RangeCalendar v-model="value" :label="label" :disabled="disabled" /></Popover></div></template>
