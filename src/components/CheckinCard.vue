<script setup lang="ts">
import Badge from './Badge.vue'
import type { MoeCheckinDay } from '../types'
defineProps<{ title: string; badge?: string; status?: string; days: MoeCheckinDay[]; hint?: string }>()
</script>
<template>
  <section class="moe-checkin-card" :aria-label="title">
    <div class="moe-checkin-head">
      <h2 class="moe-checkin-title">{{ title }}<Badge v-if="badge" color="default">{{ badge }}</Badge></h2>
      <Badge v-if="status" color="primary">{{ status }}</Badge>
    </div>
    <div class="moe-checkin-grid">
      <div v-for="item in days" :key="item.key" class="moe-checkin-day" :data-today="item.today || undefined" :data-done="item.done || undefined">
        <span>{{ item.weekday }}</span>
        <strong>{{ item.day }}</strong>
        <span>{{ item.reward }}</span>
      </div>
    </div>
    <div v-if="hint || $slots.action" class="moe-checkin-foot">
      <span v-if="hint">{{ hint }}</span>
      <slot name="action" />
    </div>
  </section>
</template>
