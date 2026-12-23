<script setup lang="ts">
import { ref } from 'vue'
const ripples = ref<{ id: number; x: number; y: number; size: number }[]>([])
let serial = 0
function create(event: PointerEvent | KeyboardEvent) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (event instanceof KeyboardEvent && (event.repeat || !['Enter', ' '].includes(event.key))) return
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const size = Math.hypot(rect.width, rect.height) * 2
  const x = event instanceof PointerEvent ? event.clientX - rect.left : rect.width / 2
  const y = event instanceof PointerEvent ? event.clientY - rect.top : rect.height / 2
  ripples.value = [...ripples.value.slice(-5), { id: serial++, x, y, size }]
}
</script>
<template><span class="moe-ripple" @pointerdown="create" @keydown="create"><slot /><span v-for="ripple in ripples" :key="ripple.id" class="moe-ripple-wave" aria-hidden="true" :style="{ left: ripple.x + 'px', top: ripple.y + 'px', width: ripple.size + 'px', height: ripple.size + 'px' }" @animationend="ripples = ripples.filter(item => item.id !== ripple.id)" /></span></template>
