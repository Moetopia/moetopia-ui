<script setup lang="ts">
import { computed } from 'vue'
import { CalendarDateTime, Time } from '@internationalized/date'
import type { DateValue, TimeValue } from 'reka-ui'
import DatePicker from './DatePicker.vue'
import TimeField from './TimeField.vue'
defineProps<{ label: string; disabled?: boolean }>()
const value = defineModel<CalendarDateTime>()
const time = computed(() => value.value ? new Time(value.value.hour, value.value.minute, value.value.second) : undefined)
function dateChanged(date?: DateValue) { value.value = date ? new CalendarDateTime(date.year, date.month, date.day, value.value?.hour ?? 0, value.value?.minute ?? 0) : undefined }
function timeChanged(time?: TimeValue | null) { if (value.value && time) value.value = value.value.set({ hour: time.hour, minute: time.minute, second: time.second }) }
</script>
<template><div class="moe-stack" style="--moe-gap:8px"><DatePicker :label="label" :disabled="disabled" :model-value="value" @update:model-value="dateChanged" /><TimeField :label="label + ' · 时间'" :disabled="disabled || !value" :model-value="time" @update:model-value="timeChanged" /></div></template>
