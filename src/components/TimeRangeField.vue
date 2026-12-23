<script setup lang="ts">
import type { TimeRangeFieldRootProps } from 'reka-ui'
import { MoeTimeRangeFieldRoot as Root, MoeTimeRangeFieldInput as Segment } from '../primitives'
defineOptions({ inheritAttrs: false })
defineProps<{ label: string; disabled?: boolean }>()
const value = defineModel<TimeRangeFieldRootProps['modelValue']>()
</script>
<template><div class="moe-field"><span class="moe-label">{{ label }}</span><Root v-model="value" v-bind="$attrs" :disabled="disabled" :aria-label="label" v-slot="{ segments }"><template v-for="kind in (['start', 'end'] as const)" :key="kind"><span v-if="kind === 'end'" aria-hidden="true">—</span><Segment v-for="(segment, i) in segments[kind]" :key="kind + i" :part="segment.part" :type="kind">{{ segment.value }}</Segment></template></Root></div></template>
