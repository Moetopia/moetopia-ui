<script setup lang="ts">
import type { TimeFieldRootProps } from 'reka-ui'
import { MoeTimeFieldRoot as Root, MoeTimeFieldInput as Segment } from '../primitives'
defineOptions({ inheritAttrs: false })
defineProps<{ label: string; disabled?: boolean }>()
const value = defineModel<TimeFieldRootProps['modelValue']>()
</script>
<template><div class="moe-field"><span class="moe-label">{{ label }}</span><Root v-model="value" v-bind="$attrs" :disabled="disabled" :aria-label="label" v-slot="{ segments }"><Segment v-for="(segment, i) in segments" :key="i" :part="segment.part">{{ segment.value }}</Segment></Root></div></template>
