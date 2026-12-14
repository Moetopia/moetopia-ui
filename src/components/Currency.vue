<script setup lang="ts">
import { computed } from 'vue'
import type { MoeSize } from '../types'
import { formatMoeCurrency } from '../currency'

const props = withDefaults(defineProps<{
  amount: string | number | null
  currency: string
  locale?: string
  useGrouping?: boolean
  unknownLabel?: string
  invalidLabel?: string
  size?: MoeSize
}>(), { locale: 'zh-CN', useGrouping: true, unknownLabel: '金额未知', invalidLabel: '金额无法显示', size: 'md' })
const formatted = computed(() => formatMoeCurrency(props.amount, props.currency, props.locale, props.useGrouping))
</script>

<template>
  <span class="moe-currency" :data-size="size" :data-unknown="!formatted.valid">
    <span v-if="$slots.icon && formatted.currency" aria-hidden="true" class="moe-currency-icon"><slot name="icon" :currency="formatted.currency" /></span>
    <span>{{ formatted.valid ? formatted.text : amount === null ? unknownLabel : invalidLabel }}</span>
  </span>
</template>
