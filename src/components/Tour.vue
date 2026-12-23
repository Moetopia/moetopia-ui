<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { MoeDialogRoot as Root, MoeDialogPortal as Portal, MoeDialogContent as Content, MoeDialogTitle as Title, MoeDialogDescription as Description } from '../primitives'
import Button from './Button.vue'
const props = defineProps<{ steps: { title: string; description: string; target?: string }[]; label?: string }>()
const open = defineModel<boolean>('open', { default: false })
const index = defineModel<number>('index', { default: 0 })
const current = computed(() => Math.max(0, Math.min(props.steps.length - 1, Math.floor(index.value) || 0)))
const step = computed(() => props.steps[current.value])
const visible = computed({ get: () => open.value && !!step.value, set: value => { open.value = value } })
const rect = ref<{ top: number; left: number; width: number; height: number }>()
function measure() { try { const target = step.value?.target ? document.querySelector(step.value.target) : undefined; const box = target?.getBoundingClientRect(); rect.value = box ? { top: box.top - 4, left: box.left - 4, width: box.width + 8, height: box.height + 8 } : undefined } catch { rect.value = undefined } }
watch([current, visible], async () => { await nextTick(); if (visible.value) measure() })
onMounted(() => { measure(); window.addEventListener('resize', measure); window.addEventListener('scroll', measure, true) })
onUnmounted(() => { window.removeEventListener('resize', measure); window.removeEventListener('scroll', measure, true) })
</script>
<template><Root v-model:open="visible"><Portal><div v-if="visible" class="moe-tour-mask" aria-hidden="true" :style="rect ? { top: rect.top + 'px', left: rect.left + 'px', width: rect.width + 'px', height: rect.height + 'px' } : { inset: '0', background: 'var(--moe-overlay)' }" /><Content v-if="step"><Title>{{ step.title }}</Title><Description>{{ step.description }}</Description><p class="moe-description">{{ current + 1 }} / {{ steps.length }}</p><div class="moe-actions"><Button variant="light" @click="open = false">结束引导</Button><Button variant="bordered" :disabled="current === 0" @click="index = current - 1">上一步</Button><Button @click="current === steps.length - 1 ? open = false : index = current + 1">{{ current === steps.length - 1 ? '完成' : '下一步' }}</Button></div></Content></Portal></Root></template>
