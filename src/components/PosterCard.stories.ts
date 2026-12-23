import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import PosterCard from './PosterCard.vue'
import { posterItems } from '../story-fixtures/catalog'

const meta = { title: 'Content/PosterCard', component: PosterCard, tags: ['autodocs'] } satisfies Meta<typeof PosterCard>
export default meta
type Story = StoryObj

export const Framed: Story = {
  render: () => ({
    components: { PosterCard },
    setup: () => ({ cover: posterItems[0].src, favorited: ref(true) }),
    template: '<div style="max-width:220px"><PosterCard v-model:favorited="favorited" title="星图与远行记录" subtitle="青羽 Sora" :cover-src="cover" cover-alt="星图与远行记录封面" badge="21:00" tag="画集" rating="7.4" meta="51 条" time-ago="1h" views="6.9k" likes="112" show-favorite featured /></div>',
  }),
}

export const BlurredSpoiler: Story = {
  render: () => ({
    components: { PosterCard },
    setup: () => ({ cover: posterItems[1].src }),
    template: '<div style="max-width:220px"><PosterCard title="旧城档案馆回廊" subtitle="藤崎 奈绪" :cover-src="cover" cover-alt="旧城档案馆回廊封面" badge="22:45" tag="设定集" rating="6.5" meta="12 条" blurred show-favorite /></div>',
  }),
}

export const BorderlessCalendar: Story = {
  render: () => ({
    components: { PosterCard },
    setup: () => ({ cover: posterItems[2].src }),
    template: '<div style="max-width:220px"><PosterCard variant="borderless" date-label="12月24日" weekday-label="周四" title="潮汐与金色灯塔" subtitle="海野 琴" :cover-src="cover" cover-alt="潮汐与金色灯塔封面" /></div>',
  }),
}
