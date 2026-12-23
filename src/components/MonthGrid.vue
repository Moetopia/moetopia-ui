<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(defineProps<{ label: string; month: string; items?: { id: string; date: string; label: string }[]; locale?: string }>(), { items: () => [], locale: 'zh-CN' })
const cells = computed(() => {
  if (!/^\d{4}-\d{2}$/.test(props.month)) return []
  const [year, month] = props.month.split('-').map(Number)
  if (!year || !month || month < 1 || month > 12) return []
  const first = new Date(Date.UTC(year, month - 1, 1))
  const offset = (first.getUTCDay() + 6) % 7
  return Array.from({ length: 42 }, (_, index) => { const date = new Date(Date.UTC(year, month - 1, 1 - offset + index)); return { iso: date.toISOString().slice(0, 10), day: date.getUTCDate(), outside: date.getUTCMonth() !== month - 1 } })
})
const weekdays = computed(() => Array.from({ length: 7 }, (_, index) => new Intl.DateTimeFormat(props.locale, { weekday: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 0, 5 + index)))))
</script>
<template><div class="moe-month-scroll"><table v-if="cells.length" class="moe-month-grid"><caption>{{ label }} · {{ month }}</caption><thead><tr><th v-for="day in weekdays" :key="day">{{ day }}</th></tr></thead><tbody><tr v-for="row in 6" :key="row"><td v-for="cell in cells.slice((row - 1) * 7, row * 7)" :key="cell.iso" :data-outside="cell.outside"><time :datetime="cell.iso">{{ cell.day }}</time><slot :date="cell.iso" :items="items.filter(item => item.date === cell.iso)"><p v-for="item in items.filter(item => item.date === cell.iso)" :key="item.id" class="moe-month-event">{{ item.label }}</p></slot></td></tr></tbody></table><p v-else class="moe-description">无效月份</p></div></template>
