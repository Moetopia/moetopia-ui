<script setup lang="ts" generic="Row extends Record<string, unknown>">
import { computed, ref, watch } from 'vue'
import type { MoeTableColumn } from '../types'
import Checkbox from './Checkbox.vue'
import SearchInput from './SearchInput.vue'
import Pagination from './Pagination.vue'
import Icon from './Icon.vue'
const props = withDefaults(defineProps<{ label: string; rows: Row[]; columns: MoeTableColumn[]; rowKey: keyof Row; pageSize?: number; selectable?: boolean; loading?: boolean; emptyLabel?: string }>(), { pageSize: 10, emptyLabel: '暂无数据' })
const query = ref('')
const selected = defineModel<string[]>('selected', { default: () => [] })
const page = defineModel<number>('page', { default: 1 })
const sortKey = defineModel<string>('sortKey', { default: '' })
const sortDirection = defineModel<'asc' | 'desc'>('sortDirection', { default: 'asc' })
const size = computed(() => Number.isFinite(props.pageSize) ? Math.max(1, Math.floor(props.pageSize)) : 10)
const filtered = computed(() => {
  const rows = props.rows.filter(row => props.columns.some(column => String(row[column.key] ?? '').toLocaleLowerCase().includes(query.value.toLocaleLowerCase())))
  if (!sortKey.value) return rows
  return rows.sort((a, b) => { const left = a[sortKey.value], right = b[sortKey.value]; const result = typeof left === 'number' && typeof right === 'number' ? left - right : String(left ?? '').localeCompare(String(right ?? ''), undefined, { numeric: true }); return sortDirection.value === 'asc' ? result : -result })
})
const current = computed(() => Math.max(1, Math.min(Math.ceil(filtered.value.length / size.value) || 1, Number.isFinite(page.value) ? Math.floor(page.value) : 1)))
const visible = computed(() => filtered.value.slice((current.value - 1) * size.value, current.value * size.value))
watch(query, () => { page.value = 1 })
function sort(key: string) { if (sortKey.value === key) sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'; else { sortKey.value = key; sortDirection.value = 'asc' } }
function toggle(id: string) { selected.value = selected.value.includes(id) ? selected.value.filter(key => key !== id) : [...selected.value, id] }
const all = computed(() => visible.value.length > 0 && visible.value.every(row => selected.value.includes(String(row[props.rowKey]))))
const some = computed(() => visible.value.some(row => selected.value.includes(String(row[props.rowKey]))))
const headerChecked = computed<boolean | 'indeterminate'>(() => all.value ? true : some.value ? 'indeterminate' : false)
function toggleAll() { const ids = visible.value.map(row => String(row[props.rowKey])); selected.value = all.value ? selected.value.filter(id => !ids.includes(id)) : [...new Set([...selected.value, ...ids])] }
</script>
<template><section class="moe-data-table" :aria-label="label"><SearchInput v-model="query" :label="`搜索${label}`" /><div class="moe-table-scroll" :aria-busy="loading"><table class="moe-table"><caption class="sr-only">{{ label }}</caption><thead><tr><th v-if="selectable"><Checkbox :model-value="headerChecked" label="选择当前页全部行" hide-label @update:model-value="toggleAll" /></th><th v-for="column in columns" :key="column.key" :aria-sort="column.sortable ? sortKey === column.key ? sortDirection === 'asc' ? 'ascending' : 'descending' : 'none' : undefined"><button v-if="column.sortable" type="button" class="moe-table-sort moe-focus" @click="sort(column.key)">{{ column.label }}<Icon name="chevron-down" class="size-3.5 transition-transform" :class="{ 'rotate-180': sortKey === column.key && sortDirection === 'asc', 'opacity-40': sortKey !== column.key }" /></button><template v-else>{{ column.label }}</template></th></tr></thead><tbody><tr v-for="row in visible" :key="String(row[rowKey])"><td v-if="selectable"><Checkbox :model-value="selected.includes(String(row[rowKey]))" :label="`选择 ${String(row[rowKey])}`" hide-label @update:model-value="toggle(String(row[rowKey]))" /></td><td v-for="column in columns" :key="column.key" :data-align="column.align"><slot :name="column.key" :row="row" :value="row[column.key]">{{ row[column.key] }}</slot></td></tr><tr v-if="!visible.length"><td :colspan="columns.length + (selectable ? 1 : 0)" class="text-center">{{ loading ? '正在加载' : emptyLabel }}</td></tr></tbody></table></div><Pagination :page="current" :total="filtered.length" :page-size="size" @update:page="page = $event" /></section></template>
