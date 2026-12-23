<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { CalendarDateTime, Time } from '@internationalized/date'
import type { DateValue, TimeValue } from 'reka-ui'
import Calendar from './Calendar.vue'
import Popover from './Popover.vue'
import TimeField from './TimeField.vue'
import Button from './Button.vue'
import Icon from './Icon.vue'
defineProps<{
  label: string
  disabled?: boolean
  placeholder?: string
  description?: string
  error?: string
  clearable?: boolean
}>()
const value = defineModel<CalendarDateTime>()
const open = ref(false)
const id = useId()
const pad = (n: number) => String(n).padStart(2, '0')
const display = computed(() => value.value
  ? `${value.value.year}-${pad(value.value.month)}-${pad(value.value.day)} ${pad(value.value.hour)}:${pad(value.value.minute)}`
  : undefined)
const time = computed(() => value.value ? new Time(value.value.hour, value.value.minute, value.value.second) : undefined)
function dateChanged(date: DateValue | DateValue[] | undefined) {
  const picked = Array.isArray(date) ? date[0] : date
  value.value = picked ? new CalendarDateTime(picked.year, picked.month, picked.day, value.value?.hour ?? 0, value.value?.minute ?? 0) : undefined
}
function timeChanged(next?: TimeValue | null) {
  if (value.value && next) value.value = value.value.set({ hour: next.hour, minute: next.minute, second: next.second })
}
function clear() {
  value.value = undefined
  open.value = false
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
          <span :class="{ 'moe-picker-placeholder': !display }">{{ display ?? placeholder ?? label }}</span>
          <Icon name="calendar" class="size-4 shrink-0 text-muted" />
        </button>
      </template>
      <Calendar :model-value="value" :label="label" :disabled="disabled" @update:model-value="dateChanged" />
      <div class="moe-picker-footer">
        <div class="flex items-center gap-2">
          <Icon name="clock" class="size-4 shrink-0 text-muted" />
          <TimeField :label="label + ' · 时间'" :disabled="disabled || !value" :model-value="time" @update:model-value="timeChanged" />
        </div>
        <div class="flex items-center gap-2">
          <Button v-if="clearable && value" size="sm" variant="light" @click="clear">清除</Button>
          <Button size="sm" @click="open = false">确定</Button>
        </div>
      </div>
    </Popover>
    <p v-if="description || error" :id="`${id}-help`" class="moe-description" :class="{ 'moe-error': error }" :role="error ? 'alert' : undefined">{{ error || description }}</p>
  </div>
</template>
