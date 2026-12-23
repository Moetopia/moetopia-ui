<script setup lang="ts">
import type { DateValue } from 'reka-ui'
import { MoeMonthPickerRoot as Root, MoeMonthPickerHeader as Header, MoeMonthPickerHeading as Heading, MoeMonthPickerPrev as Prev, MoeMonthPickerNext as Next, MoeMonthPickerGrid as Grid, MoeMonthPickerGridBody as GridBody, MoeMonthPickerGridRow as GridRow, MoeMonthPickerCell as Cell, MoeMonthPickerCellTrigger as CellTrigger } from '../primitives'
import Icon from './Icon.vue'
defineOptions({ inheritAttrs: false })
withDefaults(defineProps<{ label?: string; disabled?: boolean; locale?: string }>(), { label: '选择日期' })
const value = defineModel<DateValue | DateValue[]>()
</script>
<template><Root v-model="value" v-bind="$attrs" :disabled="disabled" :locale="locale" :aria-label="label" v-slot="{ grid }"><Header><Prev aria-label="上一页"><Icon name="chevron-left" class="size-4" /></Prev><Heading /><Next aria-label="下一页"><Icon name="chevron-right" class="size-4" /></Next></Header><Grid v-for="month in [grid]" :key="month.value.toString()"><GridBody><GridRow v-for="(row, i) in month.rows" :key="i"><Cell v-for="date in row" :key="date.toString()" :date="date"><CellTrigger :month="date" /></Cell></GridRow></GridBody></Grid><slot /></Root></template>
