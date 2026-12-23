<script setup lang="ts">
import type { DateValue } from 'reka-ui'
import { MoeCalendarRoot as Root, MoeCalendarHeader as Header, MoeCalendarHeading as Heading, MoeCalendarPrev as Prev, MoeCalendarNext as Next, MoeCalendarGrid as Grid, MoeCalendarGridBody as GridBody, MoeCalendarGridRow as GridRow, MoeCalendarCell as Cell, MoeCalendarCellTrigger as CellTrigger, MoeCalendarGridHead as GridHead, MoeCalendarHeadCell as HeadCell } from '../primitives'
import Icon from './Icon.vue'
defineOptions({ inheritAttrs: false })
withDefaults(defineProps<{ label?: string; disabled?: boolean; locale?: string }>(), { label: '选择日期' })
const value = defineModel<DateValue | DateValue[]>()
</script>
<template><Root v-model="value" v-bind="$attrs" :disabled="disabled" :locale="locale" :aria-label="label" :calendar-label="label" v-slot="{ grid, weekDays }"><Header><Prev aria-label="上一页"><Icon name="chevron-left" class="size-4" /></Prev><Heading /><Next aria-label="下一页"><Icon name="chevron-right" class="size-4" /></Next></Header><div class="moe-calendar-months"><Grid v-for="month in grid" :key="month.value.toString()"><GridHead><GridRow><HeadCell v-for="day in weekDays" :key="day">{{ day }}</HeadCell></GridRow></GridHead><GridBody><GridRow v-for="(row, i) in month.rows" :key="i"><Cell v-for="date in row" :key="date.toString()" :date="date"><CellTrigger :day="date" :month="month.value" /></Cell></GridRow></GridBody></Grid></div><slot /></Root></template>
