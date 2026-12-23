<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import Button from './Button.vue'
import Image from './Image.vue'
import type { MoeGalleryItem } from '../types'
const props = withDefaults(defineProps<{ label: string; items: MoeGalleryItem[]; previousLabel?: string; nextLabel?: string; emptyLabel?: string }>(), { previousLabel: '上一张', nextLabel: '下一张', emptyLabel: '暂无图片' })
const index = defineModel<number>('index', { default: 0 })
const id = useId()
const current = computed(() => Math.max(0, Math.min(props.items.length - 1, Number.isFinite(index.value) ? Math.trunc(index.value) : 0)))
const item = computed(() => props.items[current.value])
function move(delta: number) { index.value = Math.max(0, Math.min(props.items.length - 1, current.value + delta)) }
const direction = ref('next')
watch(current, (value, previous) => { direction.value = value >= previous ? 'next' : 'previous' }, { flush: 'sync' })
let pointer: { x: number; y: number; id: number } | undefined
function startSwipe(event: PointerEvent) { if (event.pointerType === 'touch') pointer = { x: event.clientX, y: event.clientY, id: event.pointerId } }
function finishSwipe(event: PointerEvent) {
  if (!pointer || pointer.id !== event.pointerId) return
  const dx = event.clientX - pointer.x
  const dy = event.clientY - pointer.y
  pointer = undefined
  if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1)
}
</script>
<template><section class="moe-carousel" role="region" aria-roledescription="carousel" :aria-label="label"><div :id="id" class="moe-carousel-stage" :data-direction="direction" @pointerdown="startSwipe" @pointerup="finishSwipe" @pointercancel="pointer = undefined"><Transition name="moe-slide" mode="out-in"><div v-if="item" :key="item.src + current" role="group" aria-roledescription="slide" :aria-label="`${current + 1} / ${items.length}`"><slot :item="item" :index="current"><Image :src="item.src" :alt="item.alt" :width="item.width" :height="item.height" /><p v-if="item.caption" class="moe-carousel-caption">{{ item.caption }}</p></slot></div><p v-else class="moe-description">{{ emptyLabel }}</p></Transition></div><div v-if="items.length" class="moe-gallery-controls"><Button variant="bordered" :aria-controls="id" :disabled="current === 0" @click="move(-1)">{{ previousLabel }}</Button><span role="status" aria-live="polite">{{ current + 1 }} / {{ items.length }}</span><Button variant="bordered" :aria-controls="id" :disabled="current >= items.length - 1" @click="move(1)">{{ nextLabel }}</Button><slot name="actions" :item="item" :index="current" /></div></section></template>
