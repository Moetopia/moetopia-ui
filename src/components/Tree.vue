<script setup lang="ts">
import { MoeTreeRoot as Root, MoeTreeItem as Item } from '../primitives'
import type { MoeTreeNode } from '../types'
defineProps<{ label: string; items: MoeTreeNode[]; disabled?: boolean }>()
const value = defineModel<MoeTreeNode>()
const expanded = defineModel<string[]>('expanded', { default: () => [] })
</script>
<template><Root v-model="value" v-model:expanded="expanded" :items="items" :get-key="item => item.id" :disabled="disabled" :aria-label="label" v-slot="{ flattenItems }"><Item v-for="item in flattenItems" :key="item._id" v-bind="item.bind" :disabled="item.value.disabled" :style="{ paddingInlineStart: (item.level - 1) * 18 + 10 + 'px' }" v-slot="{ isExpanded }"><svg v-if="item.hasChildren" class="moe-tree-chevron" :data-open="isExpanded || undefined" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg><span v-else class="moe-tree-spacer" aria-hidden="true" /><slot :item="item.value">{{ item.value.label }}</slot></Item></Root></template>
