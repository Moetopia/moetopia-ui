<script setup lang="ts">
import { computed, useId } from 'vue'
import { RadioGroupRoot, RadioGroupItem, RadioGroupIndicator } from 'reka-ui'
import type { MoeColor, MoeOption } from '../types'
const model = defineModel<string>()
const props = withDefaults(defineProps<{ label: string; options: MoeOption[]; disabled?: boolean; name?: string; color?: MoeColor; orientation?: 'horizontal' | 'vertical'; variant?: 'default' | 'segmented' | 'pills' }>(), { color: 'primary', variant: 'default' })
const direction = computed(() => props.orientation ?? (props.variant === 'default' ? 'vertical' : 'horizontal'))
const id = useId()
</script>

<template>
  <div class="moe-field">
    <span :id="`${id}-label`" class="moe-label">{{ label }}</span>
    <RadioGroupRoot v-model="model" :aria-labelledby="`${id}-label`" :disabled="disabled" :name="name" :orientation="direction" :data-variant="variant" :data-orientation="direction" :class="variant === 'default' ? ['flex gap-x-6 gap-y-1', direction === 'vertical' ? 'flex-col' : 'flex-wrap'] : ['moe-radio-options', `moe-tone-${color}`]">
      <template v-if="variant === 'default'">
      <label v-for="(option, index) in options" :key="option.value" :for="`${id}-${index}`" class="moe-choice" :data-disabled="!!(disabled || option.disabled)">
        <RadioGroupItem :id="`${id}-${index}`" :value="option.value" :disabled="option.disabled" :aria-labelledby="`${id}-${index}-label`" :aria-describedby="option.description ? `${id}-${index}-description` : undefined" class="moe-radio moe-focus" :class="`moe-tone-${color}`"><RadioGroupIndicator class="moe-radio-indicator" /></RadioGroupItem>
        <span class="grid gap-1"><span :id="`${id}-${index}-label`" class="moe-label">{{ option.label }}</span><span v-if="option.description" :id="`${id}-${index}-description`" class="moe-description">{{ option.description }}</span></span>
      </label>
      </template>
      <template v-else>
        <RadioGroupItem v-for="(option, index) in options" :id="`${id}-${index}`" :key="option.value" :value="option.value" :disabled="option.disabled" :aria-labelledby="`${id}-${index}-label`" :aria-describedby="option.description ? `${id}-${index}-description` : undefined" class="moe-radio-option moe-focus moe-disabled">
          <span :id="`${id}-${index}-label`">{{ option.label }}</span>
          <span v-if="option.description" :id="`${id}-${index}-description`" class="moe-description">{{ option.description }}</span>
        </RadioGroupItem>
      </template>
    </RadioGroupRoot>
  </div>
</template>
