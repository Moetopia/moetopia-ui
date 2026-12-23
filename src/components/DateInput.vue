<script setup lang="ts">
import { computed } from 'vue'
import { parseDate } from '@internationalized/date'
import type { DateValue } from 'reka-ui'
import DatePicker from './DatePicker.vue'
defineOptions({ inheritAttrs: false })
const props = defineProps<{
  label: string
  min?: string
  max?: string
  disabled?: boolean
  description?: string
  error?: string
  name?: string
  placeholder?: string
  clearable?: boolean
}>()
const model = defineModel<string>({ default: '' })
function toDate(value?: string): DateValue | undefined {
  if (!value) return undefined
  try { return parseDate(value) } catch { return undefined }
}
const dateValue = computed<DateValue | undefined>({
  get: () => toDate(model.value),
  set: next => { model.value = next ? next.toString() : '' },
})
const minValue = computed(() => toDate(props.min))
const maxValue = computed(() => toDate(props.max))
</script>
<template>
  <DatePicker
    v-bind="$attrs"
    v-model="dateValue"
    :label="label"
    :disabled="disabled"
    :description="description"
    :error="error"
    :placeholder="placeholder"
    :clearable="clearable"
    :min-value="minValue"
    :max-value="maxValue"
  />
  <input v-if="name" type="hidden" :name="name" :value="model" />
</template>
