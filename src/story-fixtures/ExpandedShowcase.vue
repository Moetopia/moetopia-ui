<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import { CalendarDate } from '@internationalized/date'
import { MoeHeading, MoeText, MoeGrid, MoePanel, MoeStack, MoeInline, MoeBanner, MoeInput, MoeTagsInput, MoeChip, MoeMultiSelect, MoeTree, MoeDatePicker, MoeDataTable, MoeImageGroup, MoeRingProgress, MoeMeterGroup, MoeStatistic, MoeButton, MoeSplitButton, MoeCallout, MoeNumberFormat } from '../index'
import { galleryItems } from './catalog'
const tags = ref(['角色扮演', '奇幻'])
const selected = ref<string[]>(['books'])
const featured = ref(true)
const date = shallowRef(new CalendarDate(2026, 12, 17))
const node = ref()
const options = [{ value: 'games', label: '游戏' }, { value: 'books', label: '书籍' }, { value: 'anime', label: '动画' }]
const tree = [{ id: 'games', label: '游戏', children: [{ id: 'rpg', label: '角色扮演' }, { id: 'adv', label: '冒险' }] }, { id: 'books', label: '书籍', children: [{ id: 'novel', label: '小说' }] }]
const rows = Array.from({ length: 12 }, (_, i) => ({ id: String(i + 1), name: `星图与远行记录 ${i + 1}`, type: i % 2 ? '游戏' : '书籍', year: 2024 + i % 3 }))
const columns = [{ key: 'name', label: '作品', sortable: true }, { key: 'type', label: '类型' }, { key: 'year', label: '发行年份', sortable: true }]
</script>
<template>
  <main class="moe-expanded-showcase">
    <header class="moe-expanded-header"><div><MoeText tone="muted" size="sm">MOETOPIA · COMPONENT LIBRARY</MoeText><MoeHeading :level="1" size="xl">让作品资料清晰而生动</MoeHeading><MoeText tone="muted">统一的主题、密度与交互语言，覆盖游戏和书籍资料的整理、展示与探索。</MoeText></div><MoeSplitButton label="保存资料" :items="[{id:'draft',label:'保存草稿'},{id:'copy',label:'另存副本'}]" /></header>
    <MoeBanner title="扩展组件已就绪" description="以下为真实 Moe 组件组合；示例数据不会发送到外部服务。" color="primary" dismissible />
    <MoeGrid :columns="2" align="start" gap="lg">
      <MoePanel><MoeHeading :level="2" size="lg">作品录入</MoeHeading><MoeInput label="作品名称" model-value="星图与远行记录" /><MoeDatePicker v-model="date" label="发行日期" /><MoeTagsInput v-model="tags" label="资料标签" /><MoeInline gap="sm"><MoeChip v-model:selected="featured" label="精选作品" selectable /><MoeChip label="已有中文版本" /><MoeButton variant="light">查看预览</MoeButton></MoeInline><MoeCallout title="补充说明">表单只维护展示状态，验证与提交行为由应用接入。</MoeCallout></MoePanel>
      <MoePanel><MoeHeading :level="2" size="lg">探索与筛选</MoeHeading><MoeMultiSelect v-model="selected" label="内容类型" :options="options" /><MoeTree v-model="node" label="作品分类" :items="tree" /><MoeInline gap="lg"><MoeRingProgress label="资料完整度" :value="72" /><MoeStatistic label="收录作品" :value="12345" /></MoeInline><MoeMeterGroup label="条目构成" :items="[{id:'game',label:'游戏',value:65},{id:'book',label:'书籍',value:35}]" /></MoePanel>
    </MoeGrid>
    <MoePanel><MoeHeading :level="2" size="lg">插图与截图</MoeHeading><MoeText tone="muted">图片支持骨架、淡入与失败恢复；点击缩略图可使用灯箱浏览。</MoeText><MoeImageGroup label="作品截图集" :items="galleryItems" /></MoePanel>
    <MoePanel><MoeHeading :level="2" size="lg">结构化资料</MoeHeading><MoeDataTable label="资料列表" :rows="rows" :columns="columns" row-key="id" :page-size="5" selectable /></MoePanel>
    <footer><MoeText tone="muted" size="sm">示例统计 <MoeNumberFormat :value="12345" /> · 所有颜色均由 Moe 主题角色提供。</MoeText></footer>
  </main>
</template>
