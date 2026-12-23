<script setup lang="ts">
import { MoeTreeRoot as Root, MoeTreeItem as Item } from '../primitives'
import type { MoeTreeNode } from '../types'
defineProps<{ label: string; items: MoeTreeNode[]; disabled?: boolean }>()
const value = defineModel<MoeTreeNode>()
const expanded = defineModel<string[]>('expanded', { default: () => [] })
</script>
<template><Root v-model="value" v-model:expanded="expanded" :items="items" :get-key="item => item.id" :disabled="disabled" :aria-label="label" v-slot="{ flattenItems }"><Item v-for="item in flattenItems" :key="item._id" v-bind="item.bind" :disabled="item.value.disabled" :style="{ paddingInlineStart: (item.level - 1) * 18 + 10 + 'px' }" v-slot="{ isExpanded }"><span v-if="item.hasChildren" aria-hidden="true">{{ isExpanded ? '⌄' : '›' }}</span><slot :item="item.value">{{ item.value.label }}</slot></Item></Root></template>
