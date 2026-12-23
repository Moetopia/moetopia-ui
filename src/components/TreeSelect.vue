<script setup lang="ts">
import { ref } from 'vue'
import Tree from './Tree.vue'
import Popover from './Popover.vue'
import Icon from './Icon.vue'
import type { MoeTreeNode } from '../types'
defineProps<{ label: string; items: MoeTreeNode[]; disabled?: boolean; placeholder?: string }>()
const value = defineModel<MoeTreeNode>()
const open = ref(false)
</script>
<template><div class="moe-field"><span class="moe-label">{{ label }}</span><Popover v-model:open="open" :label="label" align="start"><template #trigger><button type="button" class="moe-picker-trigger moe-control moe-focus moe-disabled" :disabled="disabled" :aria-label="label"><span :class="{ 'moe-picker-placeholder': !value }">{{ value?.label ?? placeholder ?? label }}</span><Icon name="chevron-down" class="size-4 shrink-0 text-muted" /></button></template><Tree v-model="value" :label="label" :items="items" :disabled="disabled" @update:model-value="open = false" /></Popover></div></template>
