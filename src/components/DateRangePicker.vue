<script setup lang="ts">
import { ref, useId } from 'vue'
import type { DateRange, DateValue } from 'reka-ui'
import RangeCalendar from './RangeCalendar.vue'
import Popover from './Popover.vue'
import Button from './Button.vue'
import Icon from './Icon.vue'
withDefaults(defineProps<{
  label: string
  disabled?: boolean
  placeholder?: string
  description?: string
  error?: string
  clearable?: boolean
  numberOfMonths?: number
  minValue?: DateValue
  maxValue?: DateValue
  presets?: { label: string; value: DateRange }[]
}>(), { numberOfMonths: 2, placeholder: '选择开始 — 结束日期' })
const value = defineModel<DateRange>({ default: () => ({ start: undefined, end: undefined }) })
const open = ref(false)
const id = useId()
function applyPreset(range: DateRange) {
  value.value = { start: range.start, end: range.end }
  open.value = false
}
function clear() {
  value.value = { start: undefined, end: undefined }
  open.value = false
}
function updateRange(next: DateRange) {
  value.value = next
  if (next.start && next.end) open.value = false
}
</script>
<template>
  <div class="moe-field">
    <span class="moe-label">{{ label }}</span>
    <Popover v-model:open="open" :label="label" align="start" width="auto">
      <template #trigger>
        <button
          type="button"
          class="moe-picker-trigger moe-control moe-focus moe-disabled"
          :disabled="disabled"
          :aria-label="label"
          :aria-invalid="!!error"
          :aria-describedby="description || error ? `${id}-help` : undefined"
        >
          <span :class="{ 'moe-picker-placeholder': !value.start }">{{ value.start ? `${value.start.toString()}${value.end ? ' — ' + value.end.toString() : ''}` : placeholder }}</span>
          <Icon name="calendar" class="size-4 shrink-0 text-muted" />
        </button>
      </template>
      <div v-if="presets?.length" class="moe-picker-presets">
        <button v-for="preset in presets" :key="preset.label" type="button" class="moe-picker-preset moe-focus" @click="applyPreset(preset.value)">
          {{ preset.label }}
        </button>
      </div>
      <RangeCalendar :model-value="value" :label="label" :disabled="disabled" :number-of-months="numberOfMonths" :min-value="minValue" :max-value="maxValue" @update:model-value="updateRange" />
      <div v-if="clearable && (value.start || value.end)" class="moe-picker-footer">
        <Button size="sm" variant="light" @click="clear">清除</Button>
      </div>
    </Popover>
    <p v-if="description || error" :id="`${id}-help`" class="moe-description" :class="{ 'moe-error': error }" :role="error ? 'alert' : undefined">{{ error || description }}</p>
  </div>
</template>
