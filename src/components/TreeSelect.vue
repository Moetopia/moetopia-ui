<script setup lang="ts">
import { ref } from 'vue'
import Tree from './Tree.vue'
import Popover from './Popover.vue'
import Button from './Button.vue'
import type { MoeTreeNode } from '../types'
defineProps<{ label: string; items: MoeTreeNode[]; disabled?: boolean }>()
const value = defineModel<MoeTreeNode>()
const open = ref(false)
</script>
<template><Popover v-model:open="open" :label="label"><template #trigger><Button variant="bordered" :disabled="disabled">{{ value?.label ?? label }}</Button></template><Tree v-model="value" :label="label" :items="items" :disabled="disabled" @update:model-value="open = false" /></Popover></template>
