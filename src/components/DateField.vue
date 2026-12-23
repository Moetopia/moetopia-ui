<script setup lang="ts">
import type { DateFieldRootProps } from 'reka-ui'
import { MoeDateFieldRoot as Root, MoeDateFieldInput as Segment } from '../primitives'
defineOptions({ inheritAttrs: false })
defineProps<{ label: string; disabled?: boolean }>()
const value = defineModel<DateFieldRootProps['modelValue']>()
</script>
<template><div class="moe-field"><span class="moe-label">{{ label }}</span><Root v-model="value" v-bind="$attrs" :disabled="disabled" :aria-label="label" v-slot="{ segments }"><Segment v-for="(segment, i) in segments" :key="i" :part="segment.part">{{ segment.value }}</Segment></Root></div></template>
