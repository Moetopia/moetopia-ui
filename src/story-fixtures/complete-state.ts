import { ref } from 'vue'
import { CalendarDate, CalendarDateTime, Time } from '@internationalized/date'
import { galleryItems } from './catalog'
export function completeState() {
  return {
    text: ref(''), checked: ref(false), selected: ref('one'), count: ref(1), size: ref(10), open: ref(false), submitted: ref(''), tags: ref(['Vue', 'Moe']), multiple: ref<string[]>([]), color: ref('#24796f'), files: ref<File[]>([]), node: ref(),
    date: ref(new CalendarDate(2026, 12, 17)), dateTime: ref(new CalendarDateTime(2026, 12, 17, 14, 30)), range: ref({ start: new CalendarDate(2026, 12, 17), end: new CalendarDate(2026, 12, 20) }), time: ref(new Time(14, 30)), timeRange: ref({ start: new Time(9, 0), end: new Time(18, 0) }),
    galleryItems,
    options: [{ value: 'one', label: '游戏' }, { value: 'two', label: '书籍' }, { value: 'three', label: '动画' }],
    menuItems: [{ id: 'draft', label: '保存草稿' }, { id: 'copy', label: '另存副本' }],
    tree: [{ id: 'games', label: '游戏', children: [{ id: 'rpg', label: '角色扮演' }, { id: 'adventure', label: '冒险' }] }, { id: 'books', label: '书籍', children: [{ id: 'novel', label: '小说' }] }],
    rows: Array.from({ length: 1000 }, (_, index) => ({ id: String(index + 1), name: `作品 ${String(index + 1).padStart(4, '0')}`, year: 2020 + index % 7 })),
    columns: [{ key: 'name', label: '作品名称', sortable: true }, { key: 'year', label: '发行年份', sortable: true }],
  }
}
