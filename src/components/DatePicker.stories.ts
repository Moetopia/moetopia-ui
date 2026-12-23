import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { shallowRef } from 'vue'
import { CalendarDate, CalendarDateTime } from '@internationalized/date'
import type { DateRange as RekaDateRange } from 'reka-ui'
import DatePicker from './DatePicker.vue'
import DateRangePicker from './DateRangePicker.vue'
import DateTimePicker from './DateTimePicker.vue'
import MonthPicker from './MonthPicker.vue'
import MonthRangePicker from './MonthRangePicker.vue'
import YearPicker from './YearPicker.vue'

const meta = {
  title: 'Controls/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Single: Story = {
  args: { label: '发行日期' },
  render: () => ({
    components: { DatePicker },
    setup: () => {
      const value = shallowRef(new CalendarDate(2026, 12, 23))
      const presets = [
        { label: '今天', value: new CalendarDate(2026, 12, 23) },
        { label: '一周后', value: new CalendarDate(2026, 12, 30) },
        { label: '月末', value: new CalendarDate(2026, 12, 31) },
      ]
      return { value, presets }
    },
    template: '<div class="max-w-sm"><DatePicker v-model="value" label="发行日期" clearable :presets="presets" /></div>',
  }),
}

export const DateRange: Story = {
  args: { label: '发售周期' },
  render: () => ({
    components: { DateRangePicker },
    setup: () => {
      const range = shallowRef<RekaDateRange>({ start: new CalendarDate(2026, 12, 17), end: new CalendarDate(2026, 12, 23) })
      const presets = [
        { label: '近 7 天', value: { start: new CalendarDate(2026, 12, 17), end: new CalendarDate(2026, 12, 23) } },
        { label: '近 30 天', value: { start: new CalendarDate(2026, 11, 24), end: new CalendarDate(2026, 12, 23) } },
        { label: '本月', value: { start: new CalendarDate(2026, 12, 1), end: new CalendarDate(2026, 12, 31) } },
      ]
      return { range, presets }
    },
    template: '<div class="max-w-md"><DateRangePicker v-model="range" label="发售周期" clearable :number-of-months="2" :presets="presets" /></div>',
  }),
}

export const DateTime: Story = {
  args: { label: '更新时间' },
  render: () => ({
    components: { DateTimePicker },
    setup: () => {
      const value = shallowRef(new CalendarDateTime(2026, 12, 23, 21, 0))
      return { value }
    },
    template: '<div class="max-w-sm"><DateTimePicker v-model="value" label="更新时间" clearable /></div>',
  }),
}

export const MonthAndYear: Story = {
  args: { label: '月份与年份' },
  render: () => ({
    components: { MonthPicker, MonthRangePicker, YearPicker },
    setup: () => {
      const month = shallowRef(new CalendarDate(2026, 12, 1))
      const monthRange = shallowRef<RekaDateRange>({ start: new CalendarDate(2026, 10, 1), end: new CalendarDate(2026, 12, 1) })
      const year = shallowRef(new CalendarDate(2026, 1, 1))
      return { month, monthRange, year }
    },
    template: '<div class="flex flex-wrap items-start gap-6"><MonthPicker v-model="month" label="选择月份" /><MonthRangePicker v-model="monthRange" label="月份范围" /><YearPicker v-model="year" label="选择年份" /></div>',
  }),
}
