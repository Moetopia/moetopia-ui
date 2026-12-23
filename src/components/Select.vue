<script setup lang="ts">
import { useId } from 'vue'
import { SelectRoot, SelectTrigger, SelectValue, SelectPortal, SelectContent, SelectViewport, SelectItem, SelectItemText, SelectItemIndicator, SelectScrollUpButton, SelectScrollDownButton } from 'reka-ui'
import { guardMoeOverlayBranch } from '../overlay-branches'
import { useMoeThemeAttributes } from '../theme-context'
import Icon from './Icon.vue'
import type { MoeOption, MoeSize } from '../types'
const moeThemeAttributes = useMoeThemeAttributes()
const model = defineModel<string>()
withDefaults(defineProps<{ label: string; options: MoeOption[]; placeholder?: string; description?: string; error?: string; disabled?: boolean; name?: string; required?: boolean; size?: MoeSize }>(), { placeholder: '请选择 · Select', size: 'md' })
const id = useId()
</script>

<template>
  <div class="moe-field">
    <label :id="`${id}-label`" :for="id" class="moe-label">{{ label }}</label>
    <SelectRoot v-model="model" :disabled="disabled" :name="name" :required="required">
      <SelectTrigger :id="id" class="moe-input moe-control moe-focus moe-disabled flex items-center justify-between gap-3 text-left" :data-size="size" :aria-labelledby="`${id}-label`" :aria-invalid="!!error" :aria-describedby="error ? `${id}-error` : description ? `${id}-description` : undefined">
        <SelectValue :placeholder="placeholder" /><Icon name="chevron-down" class="moe-select-chevron size-4 shrink-0 text-muted" />
      </SelectTrigger>
      <SelectPortal><SelectContent @pointer-down-outside="guardMoeOverlayBranch" @focus-outside="guardMoeOverlayBranch" :style="moeThemeAttributes.style" :data-theme="moeThemeAttributes['data-theme']" :data-density="moeThemeAttributes['data-density']" position="popper" align="start" :side-offset="5" class="moe-popup moe-popover min-w-[var(--reka-select-trigger-width)] max-w-[calc(100vw-24px)]">
        <SelectScrollUpButton class="flex items-center justify-center py-1 text-muted" aria-hidden="true"><Icon name="chevron-down" class="size-3.5 rotate-180" /></SelectScrollUpButton>
        <SelectViewport class="max-h-64">
          <SelectItem v-for="option in options" :key="option.value" :value="option.value" :disabled="option.disabled" class="moe-select-item">
            <SelectItemText class="flex-1">{{ option.label }}</SelectItemText><SelectItemIndicator aria-hidden="true"><Icon name="check" class="size-4" /></SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
        <SelectScrollDownButton class="flex items-center justify-center py-1 text-muted" aria-hidden="true"><Icon name="chevron-down" class="size-3.5" /></SelectScrollDownButton>
      </SelectContent></SelectPortal>
    </SelectRoot>
    <p v-if="error" :id="`${id}-error`" role="alert" class="moe-description moe-error">{{ error }}</p>
    <p v-else-if="description" :id="`${id}-description`" class="moe-description">{{ description }}</p>
  </div>
</template>
