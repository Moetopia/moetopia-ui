import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import ScheduleStrip from './ScheduleStrip.vue'
import Button from './Button.vue'

const meta = { title: 'Content/ScheduleStrip', component: ScheduleStrip, tags: ['autodocs'] } satisfies Meta<typeof ScheduleStrip>
export default meta
type Story = StoryObj

const days = [
  { key: 'wed', day: '23', weekday: '周三', count: '10部', today: true },
  { key: 'thu', day: '24', weekday: '周四', count: '7部' },
  { key: 'fri', day: '25', weekday: '周五', count: '6部' },
  { key: 'sat', day: '26', weekday: '周六', count: '16部' },
  { key: 'sun', day: '27', weekday: '周日', count: '19部' },
  { key: 'mon', day: '28', weekday: '周一', count: '4部' },
  { key: 'tue', day: '29', weekday: '周二', count: '3部' },
]

export const Default: Story = {
  render: () => ({
    components: { ScheduleStrip, Button },
    setup: () => ({
      active: ref('wed'),
      days,
      nodes: [
        { id: '21', label: '21:00', active: true },
        { id: '2130', label: '21:30' },
        { id: '2245', label: '22:45' },
        { id: '2330', label: '23:30' },
      ],
    }),
    template: '<ScheduleStrip v-model="active" label="今日更新" :days="days" current-time="14:21" status-text="已发 2 · 待发 4" range-start="今天" range-end="18:00 - 24:00" :nodes="nodes"><template #next-up><div style="display:flex;align-items:center;gap:12px"><div><div style="font-size:11px;color:var(--moe-primary-ink);font-weight:600">下一部 · 21:00</div><div style="font-size:13px;font-weight:600">薄荷色夏日站台</div></div><Button size="sm" variant="bordered">订阅</Button></div></template></ScheduleStrip>',
  }),
}
