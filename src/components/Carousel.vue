<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import Image from './Image.vue'
import Icon from './Icon.vue'
import type { MoeGalleryItem } from '../types'
const props = withDefaults(defineProps<{ label: string; items: MoeGalleryItem[]; previousLabel?: string; nextLabel?: string; emptyLabel?: string }>(), { previousLabel: '上一张', nextLabel: '下一张', emptyLabel: '暂无图片' })
const index = defineModel<number>('index', { default: 0 })
const id = useId()
const current = computed(() => Math.max(0, Math.min(props.items.length - 1, Number.isFinite(index.value) ? Math.trunc(index.value) : 0)))
const item = computed(() => props.items[current.value])
function move(delta: number) { index.value = Math.max(0, Math.min(props.items.length - 1, current.value + delta)) }
function select(target: number) { index.value = Math.max(0, Math.min(props.items.length - 1, target)) }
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
<template>
  <section class="moe-carousel" role="region" aria-roledescription="carousel" :aria-label="label">
    <div :id="id" class="moe-carousel-stage" :data-direction="direction" @pointerdown="startSwipe" @pointerup="finishSwipe" @pointercancel="pointer = undefined">
      <span v-if="items.length" class="moe-carousel-counter" role="status" aria-live="polite">{{ current + 1 }} / {{ items.length }}</span>
      <button v-if="items.length" type="button" class="moe-carousel-nav moe-carousel-prev moe-button moe-focus" :aria-label="previousLabel" :aria-controls="id" :disabled="current === 0" @click="move(-1)"><Icon name="chevron-left" class="size-4" /></button>
      <button v-if="items.length" type="button" class="moe-carousel-nav moe-carousel-next moe-button moe-focus" :aria-label="nextLabel" :aria-controls="id" :disabled="current >= items.length - 1" @click="move(1)"><Icon name="chevron-right" class="size-4" /></button>
      <Transition name="moe-slide" mode="out-in">
        <div v-if="item" :key="item.src + current" role="group" aria-roledescription="slide" :aria-label="`${current + 1} / ${items.length}`">
          <slot :item="item" :index="current">
            <Image :src="item.src" :alt="item.alt" :width="item.width" :height="item.height" />
          </slot>
        </div>
        <div v-else class="moe-carousel-empty"><p class="moe-description">{{ emptyLabel }}</p></div>
      </Transition>
    </div>
    <div v-if="items.length && (item?.caption || $slots.actions)" class="moe-carousel-bar">
      <p v-if="item?.caption" class="moe-carousel-caption">{{ item.caption }}</p>
      <div v-if="$slots.actions" class="moe-carousel-actions"><slot name="actions" :item="item" :index="current" /></div>
    </div>
    <div v-if="items.length > 1" class="moe-carousel-thumbs" role="tablist" :aria-label="`${label}缩略图`">
      <button v-for="(thumb, i) in items" :key="thumb.src + i" type="button" role="tab" class="moe-carousel-thumb moe-focus" :aria-label="thumb.alt" :aria-selected="i === current" :aria-controls="id" @click="select(i)">
        <Image :src="thumb.src" :alt="''" :ratio="16 / 9" placeholder="none" />
      </button>
    </div>
  </section>
</template>
