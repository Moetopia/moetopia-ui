<script setup lang="ts">
import type { DateRange } from 'reka-ui'
import RangeCalendar from './RangeCalendar.vue'
import Popover from './Popover.vue'
import Button from './Button.vue'
defineProps<{ label: string; disabled?: boolean }>()
const value = defineModel<DateRange>({ default: () => ({ start: undefined, end: undefined }) })
</script>
<template><Popover :label="label"><template #trigger><Button variant="bordered" :disabled="disabled">{{ value.start?.toString() ?? label }} {{ value.end ? '— ' + value.end.toString() : '' }}</Button></template><RangeCalendar v-model="value" :label="label" :disabled="disabled" /></Popover></template>
