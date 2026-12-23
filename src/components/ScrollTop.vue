<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import FloatButton from './FloatButton.vue'
withDefaults(defineProps<{ label?: string; threshold?: number }>(), { label: '返回顶部', threshold: 240 })
const y = ref(0)
const update = () => { y.value = window.scrollY }
function top() { window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }) }
onMounted(() => { update(); window.addEventListener('scroll', update, { passive: true }) })
onUnmounted(() => window.removeEventListener('scroll', update))
</script>
<template><Transition name="moe-float"><FloatButton v-if="y > threshold" :label="label" @click="top">↑</FloatButton></Transition></template>
