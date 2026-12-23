<script setup lang="ts">
import { ref } from 'vue'
import Image from './Image.vue'
import Lightbox from './Lightbox.vue'
import type { MoeGalleryItem } from '../types'
defineProps<{ label: string; items: MoeGalleryItem[] }>()
const open = ref(false)
const index = ref(0)
</script>
<template><section :aria-label="label"><div class="moe-image-grid"><button v-for="(item, i) in items" :key="item.src + i" type="button" class="moe-image-button moe-focus" :aria-label="`查看：${item.alt || i + 1}`" @click="index = i; open = true"><Image :src="item.src" :alt="item.alt" :width="item.width" :height="item.height" /></button></div><Lightbox v-model:open="open" v-model:index="index" :title="label" :items="items" /></section></template>
