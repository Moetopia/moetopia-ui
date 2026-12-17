<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useId, watch, nextTick } from 'vue'
import Button from './Button.vue'
const props = withDefaults(defineProps<{ text: string; lines?: number; expandLabel?: string; collapseLabel?: string }>(), { lines: 3, expandLabel: '展开全文', collapseLabel: '收起' })
const expanded = defineModel<boolean>('expanded', { default: false })
const element = ref<HTMLElement>()
const overflow = ref(false)
const id = useId()
const lineCount = computed(() => Number.isFinite(props.lines) ? Math.max(1, Math.floor(props.lines)) : 3)
let observer: ResizeObserver | undefined
const measure = () => { if (element.value && !expanded.value) overflow.value = element.value.scrollHeight > element.value.clientHeight + 1 }
onMounted(() => { observer = new ResizeObserver(measure); if (element.value) observer.observe(element.value); measure() })
onUnmounted(() => observer?.disconnect())
watch([() => props.text, lineCount, expanded], async () => { await nextTick(); measure() })
</script>
<template><div class="moe-line-clamp"><p :id="id" ref="element" :class="{ 'moe-line-clamp-text': !expanded }" :style="{ '-webkit-line-clamp': lineCount }">{{ text }}</p><Button v-if="overflow || expanded" variant="light" :aria-expanded="expanded" :aria-controls="id" @click="expanded = !expanded">{{ expanded ? collapseLabel : expandLabel }}</Button></div></template>
