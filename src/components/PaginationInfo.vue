<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ total: number; page: number; pageSize: number }>()
const total = computed(() => Number.isFinite(props.total) ? Math.max(0, Math.floor(props.total)) : 0)
const size = computed(() => Number.isFinite(props.pageSize) ? Math.max(1, Math.floor(props.pageSize)) : 10)
const page = computed(() => Math.max(1, Math.min(Math.ceil(total.value / size.value) || 1, Math.floor(props.page) || 1)))
</script>
<template><span class="moe-description" role="status">{{ total ? (page - 1) * size + 1 : 0 }}–{{ Math.min(total, page * size) }} / {{ total }}</span></template>
