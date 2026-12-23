<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
const props = defineProps<{ label: string; items: { id: string; label: string }[] }>()
const active = ref('')
let observer: IntersectionObserver | undefined
onMounted(() => { observer = new IntersectionObserver(entries => { const visible = entries.filter(entry => entry.isIntersecting); if (visible[0]) active.value = visible[0].target.id }, { rootMargin: '-10% 0px -60% 0px' }); for (const item of props.items) { const element = document.getElementById(item.id); if (element) observer.observe(element) } })
onUnmounted(() => observer?.disconnect())
</script>
<template><nav :aria-label="label" class="moe-anchor"><a v-for="item in items" :key="item.id" :href="'#' + encodeURIComponent(item.id)" :aria-current="active === item.id ? 'location' : undefined" class="moe-focus">{{ item.label }}</a></nav></template>
