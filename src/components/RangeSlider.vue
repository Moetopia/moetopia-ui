<script setup lang="ts">
import { computed } from 'vue'
import Slider from './Slider.vue'
const props = withDefaults(defineProps<{ label: string; min?: number; max?: number; step?: number; disabled?: boolean }>(), { min: 0, max: 100, step: 1 })
const value = defineModel<number[]>()
const range = computed({ get: () => value.value ?? [props.min, props.max], set: next => { value.value = next } })
</script>
<template><Slider v-model="range" :label="label" :min="min" :max="max" :step="step" :disabled="disabled" /></template>
