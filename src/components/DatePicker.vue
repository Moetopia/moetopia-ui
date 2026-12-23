<script setup lang="ts">
import { ref, useId } from 'vue'
import type { DateValue } from 'reka-ui'
import Calendar from './Calendar.vue'
import Popover from './Popover.vue'
import Button from './Button.vue'
import Icon from './Icon.vue'
defineProps<{
  label: string
  disabled?: boolean
  placeholder?: string
  description?: string
  error?: string
  clearable?: boolean
  minValue?: DateValue
  maxValue?: DateValue
  presets?: { label: string; value: DateValue }[]
}>()
const value = defineModel<DateValue>()
const open = ref(false)
const id = useId()
function select(date: DateValue | DateValue[] | undefined) {
  value.value = Array.isArray(date) ? date[0] : date
  open.value = false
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
          <span :class="{ 'moe-picker-placeholder': !value }">{{ value?.toString() ?? placeholder ?? label }}</span>
          <Icon name="calendar" class="size-4 shrink-0 text-muted" />
        </button>
      </template>
      <div v-if="presets?.length" class="moe-picker-presets">
        <button v-for="preset in presets" :key="preset.label" type="button" class="moe-picker-preset moe-focus" @click="select(preset.value)">
          {{ preset.label }}
        </button>
      </div>
      <Calendar :model-value="value" :label="label" :disabled="disabled" :min-value="minValue" :max-value="maxValue" @update:model-value="select" />
      <div v-if="clearable && value" class="moe-picker-footer">
        <Button size="sm" variant="light" @click="clear">清除</Button>
      </div>
    </Popover>
    <p v-if="description || error" :id="`${id}-help`" class="moe-description" :class="{ 'moe-error': error }" :role="error ? 'alert' : undefined">{{ error || description }}</p>
  </div>
</template>
