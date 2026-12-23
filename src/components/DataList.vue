<script setup lang="ts" generic="T extends Record<string, unknown>">
withDefaults(defineProps<{ label: string; items: T[]; rowKey: keyof T; loading?: boolean; emptyLabel?: string; columns?: number }>(), { emptyLabel: '暂无内容', columns: 1 })
</script>
<template><div :aria-busy="loading"><slot v-if="loading" name="loading"><p role="status">正在加载</p></slot><ul v-else-if="items.length" class="moe-data-list" :aria-label="label" :style="{ '--moe-columns': Math.max(1, Math.min(6, Math.floor(columns) || 1)) }"><li v-for="(item, index) in items" :key="String(item[rowKey])"><slot :item="item" :index="index" /></li></ul><p v-else class="moe-description"><slot name="empty">{{ emptyLabel }}</slot></p></div></template>
