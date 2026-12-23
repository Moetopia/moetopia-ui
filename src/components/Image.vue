<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
const props = withDefaults(defineProps<{ src: string; alt: string; width?: number; height?: number; ratio?: number; fit?: 'cover' | 'contain'; eager?: boolean; placeholder?: 'skeleton' | 'none'; fallbackLabel?: string; blurred?: boolean; revealLabel?: string }>(), { fit: 'cover', placeholder: 'skeleton', fallbackLabel: '图片暂不可用', revealLabel: '点击显示封面' })
const failed = ref(false)
const loaded = ref(false)
const revealed = ref(false)
const image = ref<HTMLImageElement>()
const ratio = computed(() => props.ratio && Number.isFinite(props.ratio) && props.ratio > 0 ? String(props.ratio) : props.width && props.height ? `${props.width} / ${props.height}` : undefined)
const state = computed(() => failed.value || !props.src ? 'error' : loaded.value ? 'loaded' : 'loading')
const masked = computed(() => Boolean(props.blurred && !revealed.value && !failed.value && props.src))
const emit = defineEmits<{ load: [event: Event]; error: [event: Event]; reveal: [] }>()
function checkCache() { if (image.value?.complete && image.value.naturalWidth > 0) loaded.value = true }
watch(() => props.src, async () => { failed.value = false; loaded.value = false; revealed.value = false; await nextTick(); checkCache() }, { flush: 'sync' })
watch(() => props.blurred, value => { if (!value) revealed.value = false })
onMounted(checkCache)
function complete(event: Event, success: boolean) {
  if ((event.target as HTMLImageElement).getAttribute('src') !== props.src) return
  loaded.value = success
  failed.value = !success
  if (success) emit('load', event)
  else emit('error', event)
}
function reveal() {
  revealed.value = true
  emit('reveal')
}
</script>
<template><span class="moe-image" :data-state="state" :data-blurred="masked || undefined" :aria-busy="state === 'loading' || undefined" :style="{ aspectRatio: ratio }"><img v-if="src && !failed" ref="image" :key="src" :src="src" :alt="alt" :width="width" :height="height" :loading="eager ? 'eager' : 'lazy'" decoding="async" :style="{ objectFit: fit }" @load="complete($event, true)" @error="complete($event, false)" /><button v-if="masked" type="button" class="moe-image-mask moe-focus" @click.stop="reveal"><span>{{ revealLabel }}</span></button><Transition name="moe-image-placeholder"><span v-if="state === 'loading' && placeholder === 'skeleton'" class="moe-image-placeholder" aria-hidden="true"><slot name="placeholder" /></span></Transition><span v-if="state === 'error'" class="moe-image-fallback" :role="alt ? 'img' : undefined" :aria-label="alt ? `${alt} · ${fallbackLabel}` : undefined" :aria-hidden="!alt || undefined"><slot name="fallback">{{ fallbackLabel }}</slot></span></span></template>
