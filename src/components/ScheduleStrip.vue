<script setup lang="ts">
import type { MoeScheduleDay, MoeScheduleNode } from '../types'
withDefaults(defineProps<{
  label: string
  days: MoeScheduleDay[]
  currentTime?: string
  statusText?: string
  rangeStart?: string
  rangeEnd?: string
  nodes?: MoeScheduleNode[]
  todayLabel?: string
}>(), { todayLabel: '今天' })
const activeKey = defineModel<string>({ default: '' })
</script>
<template>
  <section class="moe-schedule" :aria-label="label">
    <div class="moe-schedule-days" role="group" :aria-label="`${label}日期`">
      <button v-for="item in days" :key="item.key" type="button" class="moe-schedule-day moe-focus" :aria-pressed="activeKey === item.key" @click="activeKey = item.key">
        <span v-if="item.today" class="moe-schedule-today">{{ todayLabel }}</span>
        <span class="moe-schedule-num">{{ item.day }}</span>
        <span class="moe-schedule-meta"><strong>{{ item.weekday }}</strong>{{ item.count }}</span>
      </button>
    </div>
    <div v-if="currentTime || nodes?.length || $slots['next-up']" class="moe-schedule-timeline">
      <div v-if="currentTime || statusText">
        <div class="moe-schedule-now-label">现在</div>
        <div v-if="currentTime" class="moe-schedule-now-time">{{ currentTime }}</div>
        <div v-if="statusText" class="moe-schedule-now-status">{{ statusText }}</div>
      </div>
      <div v-if="nodes?.length" class="moe-schedule-track-wrap">
        <div v-if="rangeStart || rangeEnd" class="moe-schedule-range"><span>{{ rangeStart }}</span><span>{{ rangeEnd }}</span></div>
        <div class="moe-schedule-track">
          <div v-for="node in nodes" :key="node.id" class="moe-schedule-node" :data-active="node.active || undefined"><span>{{ node.label }}</span></div>
        </div>
      </div>
      <div v-if="$slots['next-up']" class="moe-schedule-next"><slot name="next-up" /></div>
    </div>
  </section>
</template>
