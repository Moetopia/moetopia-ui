<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import { CalendarDate } from '@internationalized/date'
import { MoeHeading, MoeText, MoeGrid, MoePanel, MoeInline, MoeBanner, MoeInput, MoeTagsInput, MoeChip, MoeMultiSelect, MoeTree, MoeDatePicker, MoeDateRangePicker, MoeDataTable, MoeImageGroup, MoeRingProgress, MoeMeterGroup, MoeStatistic, MoeButton, MoeSplitButton, MoeCallout, MoeNumberFormat, MoePosterCard, MoeScheduleStrip, MoeCheckinCard, type MoeCheckinDay } from '../index'
import type { DateRange } from 'reka-ui'
import { galleryItems, posterItems } from './catalog'

const tags = ref(['角色扮演', '奇幻'])
const selected = ref<string[]>(['books'])
const featured = ref(true)
const date = shallowRef(new CalendarDate(2026, 12, 23))
const range = shallowRef<DateRange>({ start: new CalendarDate(2026, 12, 17), end: new CalendarDate(2026, 12, 23) })
const rangePresets = [
  { label: '近 7 天', value: { start: new CalendarDate(2026, 12, 17), end: new CalendarDate(2026, 12, 23) } },
  { label: '本月', value: { start: new CalendarDate(2026, 12, 1), end: new CalendarDate(2026, 12, 31) } },
]
const node = ref()
const activeDay = ref('wed')
const signed = ref(false)
const favIds = ref<string[]>(['1'])
const options = [{ value: 'games', label: '游戏' }, { value: 'books', label: '书籍' }, { value: 'anime', label: '动画' }]
const tree = [{ id: 'games', label: '游戏', children: [{ id: 'rpg', label: '角色扮演' }, { id: 'adv', label: '冒险' }] }, { id: 'books', label: '书籍', children: [{ id: 'novel', label: '小说' }] }]
const rows = Array.from({ length: 12 }, (_, i) => ({ id: String(i + 1), name: `星图与远行记录 ${i + 1}`, type: i % 2 ? '游戏' : '书籍', year: 2024 + i % 3 }))
const columns = [{ key: 'name', label: '作品', sortable: true }, { key: 'type', label: '类型' }, { key: 'year', label: '发行年份', sortable: true }]
const scheduleDays = [
  { key: 'wed', day: '23', weekday: '周三', count: '10部', today: true },
  { key: 'thu', day: '24', weekday: '周四', count: '7部' },
  { key: 'fri', day: '25', weekday: '周五', count: '6部' },
  { key: 'sat', day: '26', weekday: '周六', count: '16部' },
  { key: 'sun', day: '27', weekday: '周日', count: '19部' },
  { key: 'mon', day: '28', weekday: '周一', count: '4部' },
  { key: 'tue', day: '29', weekday: '周二', count: '3部' },
]
const scheduleNodes = [
  { id: '21', label: '21:00', active: true },
  { id: '2130', label: '21:30' },
  { id: '2245', label: '22:45' },
  { id: '2330', label: '23:30' },
]
const checkinDays = ref<MoeCheckinDay[]>([
  { key: '1', weekday: '周一', day: '21', reward: '已签', done: true },
  { key: '2', weekday: '周二', day: '22', reward: '已签', done: true },
  { key: '3', weekday: '周三', day: '23', reward: '+20', today: true },
  { key: '4', weekday: '周四', day: '24', reward: '+25' },
  { key: '5', weekday: '周五', day: '25', reward: '+30' },
  { key: '6', weekday: '周六', day: '26', reward: '+35' },
  { key: '7', weekday: '周日', day: '27', reward: '+45' },
])
const posters = [
  { id: '1', title: '星图与远行记录', subtitle: '青羽 Sora', badge: '21:00', tag: '画集', rating: '7.4', meta: '51 条', timeAgo: '1h', views: '6.9k', likes: '112', cover: posterItems[0], featured: true },
  { id: '2', title: '旧城档案馆回廊', subtitle: '藤崎 奈绪', badge: '21:30', tag: '设定集', rating: '6.5', meta: '12 条', timeAgo: '2h', views: '2.8k', likes: '42', cover: posterItems[1], blurred: true },
  { id: '3', title: '潮汐与金色灯塔', subtitle: '海野 琴', badge: '22:45', tag: '插画', rating: '6.9', meta: '24 条', timeAgo: '3h', views: '3.1k', likes: '55', cover: posterItems[2] },
]
function toggleFav(id: string, value: boolean) {
  favIds.value = value ? [...new Set([...favIds.value, id])] : favIds.value.filter(item => item !== id)
}
function signToday() {
  signed.value = true
  checkinDays.value[2] = { ...checkinDays.value[2], reward: '已签', done: true, today: false }
}
</script>
<template>
  <main class="moe-expanded-showcase">
    <header class="moe-expanded-header">
      <div>
        <MoeHeading :level="1" size="xl">作品图鉴与日常更新</MoeHeading>
        <MoeText tone="muted">每日更新日程、海报墙、签到与资料筛选。</MoeText>
      </div>
      <MoeSplitButton label="保存资料" :items="[{ id: 'draft', label: '保存草稿' }, { id: 'copy', label: '另存副本' }]" />
    </header>
    <MoeScheduleStrip v-model="activeDay" label="今日更新" :days="scheduleDays" current-time="14:21" status-text="已发 2 · 待发 4" range-start="今天" range-end="18:00 - 24:00" :nodes="scheduleNodes">
      <template #next-up>
        <div class="flex items-center gap-3">
          <div>
            <div class="text-xs font-semibold text-primary">下一部 · 21:00</div>
            <div class="text-sm font-semibold">星图与远行记录</div>
          </div>
          <MoeButton size="sm" variant="bordered">订阅</MoeButton>
        </div>
      </template>
    </MoeScheduleStrip>
    <section class="grid gap-3">
      <MoeHeading :level="2" size="lg">最新收录海报墙</MoeHeading>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <MoePosterCard v-for="item in posters" :key="item.id" :favorited="favIds.includes(item.id)" :title="item.title" :subtitle="item.subtitle" :cover-src="item.cover.src" :cover-alt="item.cover.alt" :badge="item.badge" :tag="item.tag" :rating="item.rating" :meta="item.meta" :time-ago="item.timeAgo" :views="item.views" :likes="item.likes" :featured="item.featured" :blurred="item.blurred" show-favorite @update:favorited="value => toggleFav(item.id, value)" />
      </div>
    </section>
    <MoeCheckinCard title="每日签到" badge="连续奖励" :status="signed ? '已连签 3 天' : '已连签 2 天'" :days="checkinDays" hint="连签满 7 天可额外获得画廊徽章">
      <template #action><MoeButton :disabled="signed" @click="signToday">{{ signed ? '今日已签' : '立即签到' }}</MoeButton></template>
    </MoeCheckinCard>
    <MoeBanner title="扩展组件已就绪" description="当前页面聚合了日程、海报墙、表单与数据表格组件。" color="primary" dismissible />
    <MoeGrid :columns="2" align="start" gap="lg">
      <MoePanel>
        <MoeHeading :level="2" size="lg">作品录入</MoeHeading>
        <MoeInput label="作品名称" model-value="星图与远行记录" />
        <MoeDatePicker v-model="date" label="发行日期" />
        <MoeTagsInput v-model="tags" label="资料标签" />
        <MoeInline gap="sm"><MoeChip v-model:selected="featured" label="精选作品" selectable /><MoeChip label="已有中文版本" /><MoeButton variant="light">查看预览</MoeButton></MoeInline>
        <MoeCallout title="补充说明">修改标签或日期后可即时预览条目效果。</MoeCallout>
      </MoePanel>
      <MoePanel>
        <MoeHeading :level="2" size="lg">探索与筛选</MoeHeading>
        <MoeMultiSelect v-model="selected" label="内容类型" :options="options" />
        <MoeDateRangePicker v-model="range" label="发售时间范围" clearable :presets="rangePresets" />
        <MoeTree v-model="node" label="作品分类" :items="tree" />
        <MoeInline gap="lg"><MoeRingProgress label="资料完整度" :value="72" /><MoeStatistic label="收录作品" :value="12345" /></MoeInline>
        <MoeMeterGroup label="条目构成" :items="[{ id: 'game', label: '游戏', value: 65 }, { id: 'book', label: '书籍', value: 35 }]" />
      </MoePanel>
    </MoeGrid>
    <MoePanel>
      <MoeHeading :level="2" size="lg">插图与截图</MoeHeading>
      <MoeText tone="muted">图片支持骨架、淡入与失败恢复；点击缩略图可使用灯箱浏览。</MoeText>
      <MoeImageGroup label="作品截图集" :items="galleryItems" />
    </MoePanel>
    <MoePanel>
      <MoeHeading :level="2" size="lg">结构化资料</MoeHeading>
      <MoeDataTable label="资料列表" :rows="rows" :columns="columns" row-key="id" :page-size="5" selectable />
    </MoePanel>
    <footer><MoeText tone="muted" size="sm">共收录 <MoeNumberFormat :value="12345" /> 部作品</MoeText></footer>
  </main>
</template>
