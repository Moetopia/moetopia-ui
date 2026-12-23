<script setup lang="ts">
import NumberFormat from './NumberFormat.vue'
defineProps<{ label: string; value: number | bigint | null; locale?: string; options?: Intl.NumberFormatOptions; description?: string }>()
</script>
<template><div class="moe-statistic"><p class="moe-label">{{ label }}</p><p class="moe-statistic-value"><slot name="prefix" /><NumberFormat :value="value" :locale="locale" :options="options" /><slot name="suffix" /></p><p v-if="description" class="moe-description">{{ description }}</p></div></template>
