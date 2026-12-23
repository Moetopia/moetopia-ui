<script setup lang="ts">
import RadioGroup from './RadioGroup.vue'
import type { MoeOption } from '../types'
defineProps<{ label: string; options: MoeOption[]; disabled?: boolean; name?: string }>()
const value = defineModel<string>()
</script>
<template><RadioGroup v-model="value" :label="label" :options="options" :disabled="disabled" :name="name" variant="segmented" /></template>
