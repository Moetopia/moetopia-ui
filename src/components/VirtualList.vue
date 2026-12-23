<script setup lang="ts" generic="T extends Record<string, unknown>">
import { computed, ref } from 'vue'
import { useVirtualizer } from '@tanstack/vue-virtual'
const props = withDefaults(defineProps<{ label: string; items: T[]; rowKey: keyof T; height?: number; estimateSize?: number }>(), { height: 360, estimateSize: 48 })
const viewport = ref<HTMLElement>()
const virtualizer = useVirtualizer(computed(() => ({ count: props.items.length, getScrollElement: () => viewport.value ?? null, estimateSize: () => Number.isFinite(props.estimateSize) ? Math.max(20, props.estimateSize) : 48, overscan: 6, getItemKey: (index: number) => String(props.items[index]?.[props.rowKey] ?? index) })))
defineExpose({ scrollToIndex: (index: number) => virtualizer.value.scrollToIndex(Math.max(0, Math.min(props.items.length - 1, index))) })
</script>
<template><div ref="viewport" class="moe-virtual-list moe-focus" role="list" :aria-label="label" tabindex="0" :style="{ height: (Number.isFinite(height) ? Math.max(80, height) : 360) + 'px' }"><div :style="{ height: virtualizer.getTotalSize() + 'px', position: 'relative' }"><div v-for="row in virtualizer.getVirtualItems()" :key="String(row.key)" :ref="el => el && virtualizer.measureElement(el as Element)" :data-index="row.index" role="listitem" :aria-posinset="row.index + 1" :aria-setsize="items.length" class="moe-virtual-row" :style="{ transform: `translateY(${row.start}px)` }"><slot :item="items[row.index]!" :index="row.index" /></div></div></div></template>
