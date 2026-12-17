<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import Dialog from './Dialog.vue'
import Button from './Button.vue'
import Image from './Image.vue'
import type { MoeGalleryItem } from '../types'
const props = withDefaults(defineProps<{ items: MoeGalleryItem[]; title: string; closeLabel?: string; previousLabel?: string; nextLabel?: string }>(), { closeLabel: '关闭', previousLabel: '上一张', nextLabel: '下一张' })
const open = defineModel<boolean>('open', { default: false })
const index = defineModel<number>('index', { default: 0 })
const current = computed(() => Math.max(0, Math.min(props.items.length - 1, Number.isFinite(index.value) ? Math.trunc(index.value) : 0)))
const item = computed(() => props.items[current.value])
const visible = computed({ get: () => open.value && !!item.value, set: value => { open.value = value } })
const stage = ref<HTMLElement>()
let opener: HTMLElement | undefined
watch(visible, value => { if (value && typeof document !== 'undefined') opener = document.activeElement instanceof HTMLElement ? document.activeElement : undefined })
function focusStage(event: Event) { event.preventDefault(); nextTick(() => stage.value?.focus()) }
function restoreFocus(event: Event) { if (opener?.isConnected) { event.preventDefault(); opener.focus() } }
function move(delta: number) { index.value = Math.max(0, Math.min(props.items.length - 1, current.value + delta)) }
function keydown(event: KeyboardEvent) {
  if ((event.target as HTMLElement).closest('input, textarea, select, [contenteditable="true"]')) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1) }
}
</script>
<template><Dialog v-model:open="visible" :title="title" :close-label="closeLabel" :show-close-action="false" size="lg" @open-auto-focus="focusStage" @close-auto-focus="restoreFocus"><template v-if="$slots.trigger" #trigger><slot name="trigger" /></template><div v-if="item" ref="stage" class="moe-lightbox moe-focus" tabindex="-1" @keydown="keydown"><Image :key="item.src" :src="item.src" :alt="item.alt" :width="item.width" :height="item.height" fit="contain" eager /><p v-if="item.caption" class="moe-description">{{ item.caption }}</p><div class="moe-gallery-controls"><Button :disabled="current === 0" variant="bordered" @click="move(-1)">{{ previousLabel }}</Button><span role="status" aria-live="polite">{{ current + 1 }} / {{ items.length }}</span><Button :disabled="current >= items.length - 1" variant="bordered" @click="move(1)">{{ nextLabel }}</Button></div></div></Dialog></template>
