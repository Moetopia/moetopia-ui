import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Carousel from './Carousel.vue'
import Lightbox from './Lightbox.vue'
import Timeline from './Timeline.vue'
import LineClamp from './LineClamp.vue'
import Spoiler from './Spoiler.vue'
import Card from './Card.vue'
import Badge from './Badge.vue'
import Button from './Button.vue'
import StarRating from './StarRating.vue'
import { galleryItems, timelineItems, synopsis } from '../story-fixtures/catalog'
const meta = { title: 'Pages/Catalog', tags: ['autodocs'], render: () => ({ components: { Carousel, Lightbox, Timeline, LineClamp, Spoiler, Card, Badge, Button, StarRating }, setup: () => ({ galleryItems, timelineItems, synopsis, open: ref(false), index: ref(0) }), template: `<main class="moe-catalog-demo"><header><Badge>作品资料</Badge><h1 class="mt-3 text-3xl font-semibold">星图与远行记录</h1><p class="mt-2 text-muted">游戏与书籍信息站 · 组件组合示例</p></header><div class="moe-catalog-grid"><div class="grid gap-6"><Carousel v-model:index="index" label="作品截图" :items="galleryItems"><template #actions><Button variant="light" @click="open = true">放大查看</Button></template></Carousel><Card title="作品简介"><LineClamp :text="synopsis" :lines="3" /><div class="mt-4"><Spoiler><p>以下为终章讨论：记录者终于找到了星图的原作者。</p></Spoiler></div></Card></div><div class="grid content-start gap-6"><Card title="读者评分"><StarRating label="社区评分" :model-value="4" :max="5" readonly /></Card><Card title="发行记录"><Timeline label="发行时间线" :items="timelineItems" /></Card></div></div><Lightbox v-model:open="open" v-model:index="index" title="作品截图" :items="galleryItems" /></main>` }) } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
