<script setup lang="ts">
import Tag from './Tag.vue'
import Icon from './Icon.vue'
import type { MoeColor } from '../types'
withDefaults(defineProps<{ label: string; selectable?: boolean; removable?: boolean; disabled?: boolean; color?: MoeColor; removeLabel?: string }>(), { color: 'primary' })
const selected = defineModel<boolean>('selected', { default: false })
defineEmits<{ remove: [] }>()
</script>
<template><button v-if="selectable" type="button" class="moe-chip moe-focus" :class="`moe-tone-${color}`" :disabled="disabled" :aria-pressed="selected" :data-selected="selected" @click="selected = !selected"><Icon name="check" class="size-4" :style="{ opacity: selected ? 1 : 0 }" />{{ label }}</button><Tag v-else :label="label" :color="color" :removable="removable" :disabled="disabled" :remove-label="removeLabel" @remove="$emit('remove')" /></template>
