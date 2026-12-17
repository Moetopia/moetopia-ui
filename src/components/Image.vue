<script setup lang="ts">
import { ref, watch } from 'vue'
const props = withDefaults(defineProps<{ src: string; alt: string; width?: number; height?: number; fit?: 'cover' | 'contain'; eager?: boolean; fallbackLabel?: string }>(), { fit: 'cover', fallbackLabel: '图片暂不可用' })
const failed = ref(false)
watch(() => props.src, () => { failed.value = false })
defineEmits<{ load: [event: Event]; error: [event: Event] }>()
</script>
<template><span class="moe-image" :style="{ aspectRatio: width && height ? `${width} / ${height}` : undefined }"><img v-if="src && !failed" :key="src" :src="src" :alt="alt" :width="width" :height="height" :loading="eager ? 'eager' : 'lazy'" decoding="async" :style="{ objectFit: fit }" @load="$emit('load', $event)" @error="failed = true; $emit('error', $event)" /><span v-else class="moe-image-fallback" :role="alt ? 'img' : undefined" :aria-label="alt ? `${alt} · ${fallbackLabel}` : undefined" :aria-hidden="!alt || undefined"><slot name="fallback">{{ fallbackLabel }}</slot></span></span></template>
