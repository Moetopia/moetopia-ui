<script setup lang="ts">
import type { MoeTimelineItem } from '../types'
defineProps<{ label: string; items: MoeTimelineItem[] }>()
</script>
<template><ol class="moe-timeline" :aria-label="label"><li v-for="item in items" :key="item.id" :data-state="item.state ?? 'default'"><span class="moe-timeline-marker" aria-hidden="true" /><div><time v-if="item.date" :datetime="item.datetime" class="moe-description">{{ item.date }}</time><h3 class="moe-timeline-title">{{ item.title }}</h3><p v-if="item.description" class="moe-description">{{ item.description }}</p><slot :name="item.id" :item="item" /></div></li></ol></template>
