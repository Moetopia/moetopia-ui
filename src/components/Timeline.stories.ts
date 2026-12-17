import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Timeline from './Timeline.vue'
import { timelineItems } from '../story-fixtures/catalog'
const meta = { title: 'Content/Timeline', component: Timeline, tags: ['autodocs'], args: { label: '出版时间线', items: timelineItems } } satisfies Meta<typeof Timeline>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Empty: Story = { args: { items: [] } }
