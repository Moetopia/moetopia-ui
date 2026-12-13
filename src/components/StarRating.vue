<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue'
import { RadioGroupRoot, RadioGroupItem } from 'reka-ui'
import Button from './Button.vue'

const props = withDefaults(defineProps<{
  label: string
  max?: number
  disabled?: boolean
  readonly?: boolean
  clearable?: boolean
  clearLabel?: string
  emptyLabel?: string
  valueLabel?: (value: number, max: number) => string
  name?: string
}>(), { max: 5, clearable: true, clearLabel: '清除评分', emptyLabel: '暂未评分' })
const model = defineModel<number | null>({ default: null })
const id = useId()
const hovered = ref<number | null>(null)
const group = ref<InstanceType<typeof RadioGroupRoot>>()
const limit = computed(() => Number.isFinite(props.max) && props.max >= 1 ? Math.floor(props.max) : 5)
const selected = computed(() => model.value !== null && Number.isInteger(model.value) && model.value >= 1 && model.value <= limit.value ? model.value : null)
const radioValue = computed({
  get: () => selected.value === null ? '' : String(selected.value),
  set: (value: string) => {
    const next = Number(value)
    if (!props.disabled && !props.readonly && Number.isInteger(next) && next >= 1 && next <= limit.value) model.value = next
  },
})
const textFor = (value: number) => props.valueLabel?.(value, limit.value) ?? `${value} / ${limit.value}`
const summary = computed(() => selected.value === null ? props.emptyLabel : textFor(selected.value))
const display = computed(() => props.disabled || props.readonly ? selected.value : hovered.value ?? selected.value)
async function clear() {
  if (props.disabled || props.readonly) return
  model.value = null
  hovered.value = null
  await nextTick()
  group.value?.$el.querySelector('[role="radio"]')?.focus()
}
</script>

<template>
  <div class="moe-field moe-star-rating">
    <span :id="`${id}-label`" class="moe-label">{{ label }}</span>
    <div v-if="readonly" role="img" :aria-label="`${label}: ${summary}`" class="moe-stars moe-stars--readonly">
      <svg v-for="n in limit" :key="n" viewBox="0 0 24 24" aria-hidden="true" class="moe-star-icon" :data-filled="selected !== null && selected >= n"><path d="m12 3 2.78 5.63 6.22.9-4.5 4.39 1.06 6.2L12 17.19l-5.56 2.93 1.06-6.2L3 9.53l6.22-.9Z" /></svg>
    </div>
    <RadioGroupRoot v-else ref="group" v-model="radioValue" :name="name" :disabled="disabled" orientation="horizontal" :aria-labelledby="`${id}-label`" :aria-describedby="`${id}-value`" class="moe-stars" @mouseleave="hovered = null" @focusout="hovered = null">
      <RadioGroupItem v-for="n in limit" :key="n" :value="String(n)" :aria-label="textFor(n)" class="moe-star-button moe-focus moe-disabled" @mouseenter="hovered = n">
        <svg viewBox="0 0 24 24" aria-hidden="true" class="moe-star-icon" :data-filled="display !== null && display >= n"><path d="m12 3 2.78 5.63 6.22.9-4.5 4.39 1.06 6.2L12 17.19l-5.56 2.93 1.06-6.2L3 9.53l6.22-.9Z" /></svg>
      </RadioGroupItem>
    </RadioGroupRoot>
    <div class="flex flex-wrap items-center gap-2">
      <span :id="`${id}-value`" class="moe-description"><slot name="value" :value="selected" :max="limit">{{ summary }}</slot></span>
      <Button v-if="clearable && !readonly && selected !== null" size="sm" variant="light" :disabled="disabled" @click="clear">{{ clearLabel }}</Button>
    </div>
  </div>
</template>
