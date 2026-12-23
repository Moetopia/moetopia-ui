import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import CheckinCard from './CheckinCard.vue'
import Button from './Button.vue'
import type { MoeCheckinDay } from '../types'

const meta = { title: 'Content/CheckinCard', component: CheckinCard, tags: ['autodocs'] } satisfies Meta<typeof CheckinCard>
export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => ({
    components: { CheckinCard, Button },
    setup() {
      const checked = ref(false)
      const days = ref<MoeCheckinDay[]>([
        { key: '1', weekday: '周一', day: '21', reward: '已签', done: true },
        { key: '2', weekday: '周二', day: '22', reward: '已签', done: true },
        { key: '3', weekday: '周三', day: '23', reward: '+20', today: true },
        { key: '4', weekday: '周四', day: '24', reward: '+25' },
        { key: '5', weekday: '周五', day: '25', reward: '+30' },
        { key: '6', weekday: '周六', day: '26', reward: '+35' },
        { key: '7', weekday: '周日', day: '27', reward: '+45' },
      ])
      function sign() {
        checked.value = true
        days.value[2] = { ...days.value[2], reward: '已签', done: true, today: false }
      }
      return { checked, days, sign }
    },
    template: '<div style="max-width:680px"><CheckinCard title="每日签到" badge="连续奖励" :status="checked ? \'已连签 3 天\' : \'已连签 2 天\'" :days="days" hint="连签满 7 天可额外获得画廊徽章"><template #action><Button :disabled="checked" @click="sign">{{ checked ? \'今日已签\' : \'立即签到\' }}</Button></template></CheckinCard></div>',
  }),
}
