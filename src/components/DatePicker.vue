<script setup lang="ts">
import { ref } from 'vue'
import type { DateValue } from 'reka-ui'
import Calendar from './Calendar.vue'
import Popover from './Popover.vue'
import Button from './Button.vue'
defineProps<{ label: string; disabled?: boolean }>()
const value = defineModel<DateValue>()
const open = ref(false)
function select(date: DateValue | DateValue[] | undefined) { value.value = Array.isArray(date) ? date[0] : date; open.value = false }
</script>
<template><Popover v-model:open="open" :label="label"><template #trigger><Button variant="bordered" :disabled="disabled">{{ value?.toString() ?? label }}</Button></template><Calendar :model-value="value" :label="label" :disabled="disabled" @update:model-value="select" /></Popover></template>
