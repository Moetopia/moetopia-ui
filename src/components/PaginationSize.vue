<script setup lang="ts">
import { computed } from 'vue'
import Select from './Select.vue'
const props = withDefaults(defineProps<{ sizes?: number[]; label?: string }>(), { sizes: () => [10, 20, 50], label: '每页数量' })
const value = defineModel<number>({ default: 10 })
const text = computed({ get: () => String(value.value), set: input => { const size = Number(input); if (Number.isFinite(size) && size > 0) value.value = size } })
const options = computed(() => props.sizes.filter(size => Number.isInteger(size) && size > 0).map(size => ({ value: String(size), label: String(size) })))
</script>
<template><Select v-model="text" :label="label" :options="options" /></template>
