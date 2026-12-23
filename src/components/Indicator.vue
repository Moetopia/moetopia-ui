<script setup lang="ts">
import { computed } from 'vue'
import type { MoeColor } from '../types'
const props = withDefaults(defineProps<{ label: string; count?: number; max?: number; visible?: boolean; showZero?: boolean; color?: MoeColor }>(), { max: 99, visible: true, color: 'danger' })
const count = computed(() => props.count !== undefined && Number.isFinite(props.count) ? Math.max(0, Math.floor(props.count)) : undefined)
const limit = computed(() => Number.isFinite(props.max) ? Math.max(1, Math.floor(props.max)) : 99)
</script>
<template><span class="moe-indicator"><slot /><span v-if="visible && (count !== 0 || showZero)" class="moe-indicator-badge" :class="`moe-tone-${color}`" :data-dot="count === undefined" role="img" :aria-label="label + (count === undefined ? '' : ' ' + count)">{{ count === undefined ? '' : count > limit ? limit + '+' : count }}</span></span></template>
