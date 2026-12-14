<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'
import Button from './Button.vue'
import RadioGroup from './RadioGroup.vue'
import type { MoeEditorEntity, MoeEditorEntityKind, MoeEditorEntitySearch, MoeEditorEntitySerializer, MoeEditorMode, MoeMarkdownEditorLabels } from '../editor'

const props = withDefaults(defineProps<{
  label: string
  placeholder?: string
  description?: string
  error?: string
  disabled?: boolean
  readonly?: boolean
  rows?: number
  entityKinds?: MoeEditorEntityKind[]
  searchEntities?: MoeEditorEntitySearch
  serializeEntity?: MoeEditorEntitySerializer
  debounceMs?: number
  labels?: Partial<MoeMarkdownEditorLabels>
  countLabel?: (count: number) => string
}>(), { rows: 8, debounceMs: 150 })
const model = defineModel<string>({ default: '' })
const mode = defineModel<MoeEditorMode>('mode', { default: 'split' })
const labels = computed<MoeMarkdownEditorLabels>(() => ({
  format: 'Markdown 格式', heading: '二级标题', bold: '加粗', italic: '斜体', strike: '删除线', quote: '引用', code: '行内代码', list: '无序列表', link: '插入链接', sample: '文本',
  mode: '编辑器视图', write: '编辑', split: '分屏', preview: '预览', previewRegion: '正文预览', previewFallback: '尚未提供渲染器，以下为纯文本预览',
  search: '搜索引用', close: '关闭搜索', loading: '正在搜索…', empty: '没有匹配的结果', searchError: '搜索失败，请重试', insertError: '无法插入所选引用，请重试', retry: '重试', more: '加载更多', results: '搜索结果', ...props.labels,
}))
const id = useId()
const textarea = ref<HTMLTextAreaElement>()
const searchInput = ref<HTMLInputElement>()
const activeKind = ref<string | null>(null)
const query = ref('')
const items = ref<MoeEditorEntity[]>([])
const cursor = ref<string>()
const pending = ref(false)
const failed = ref(false)
const insertFailed = ref(false)
const activeIndex = ref(-1)
const canEdit = computed(() => !props.disabled && !props.readonly)
const kinds = computed(() => props.searchEntities && props.serializeEntity ? props.entityKinds ?? [] : [])
const modeOptions = computed(() => [{ value: 'write', label: labels.value.write }, { value: 'split', label: labels.value.split }, { value: 'preview', label: labels.value.preview }])
const count = computed(() => { const length = Array.from(model.value).length; return props.countLabel?.(length) ?? `${length} 字符` })
let selection = { start: 0, end: 0, source: model.value }
let trigger: HTMLElement | null = null
let sequence = 0
let controller: AbortController | undefined
let timer: ReturnType<typeof setTimeout> | undefined
let retryCursor: string | undefined

function captureSelection() {
  if (textarea.value) selection = { start: textarea.value.selectionStart, end: textarea.value.selectionEnd, source: model.value }
  else if (selection.source !== model.value) selection = { start: model.value.length, end: model.value.length, source: model.value }
}
function stopSearch() {
  sequence++
  controller?.abort()
  clearTimeout(timer)
  pending.value = false
}
function closePicker(returnFocus = true) {
  stopSearch()
  activeKind.value = null
  if (returnFocus) nextTick(() => trigger?.focus())
}
function openPicker(kind: string, event: MouseEvent) {
  if (!canEdit.value) return
  captureSelection()
  trigger = event.currentTarget as HTMLElement
  if (activeKind.value === kind) return closePicker()
  query.value = ''
  activeKind.value = kind
  nextTick(() => searchInput.value?.focus())
}
async function search(nextCursor?: string) {
  const kind = activeKind.value
  const provider = props.searchEntities
  if (!kind || !provider || !canEdit.value) return
  stopSearch()
  const request = sequence
  const abort = new AbortController()
  controller = abort
  pending.value = true
  failed.value = false
  insertFailed.value = false
  retryCursor = nextCursor
  try {
    const result = await provider({ kind, query: query.value, cursor: nextCursor, signal: abort.signal })
    if (request !== sequence || abort.signal.aborted) return
    const seen = new Set<string>()
    items.value = [...(nextCursor ? items.value : []), ...result.items].filter(item => { if (seen.has(item.key)) return false; seen.add(item.key); return true })
    cursor.value = result.nextCursor
    activeIndex.value = items.value.length ? 0 : -1
  } catch {
    if (request === sequence && !abort.signal.aborted) failed.value = true
  } finally {
    if (request === sequence) pending.value = false
  }
}
watch([activeKind, query, () => props.searchEntities, canEdit], () => {
  stopSearch()
  items.value = []
  cursor.value = undefined
  activeIndex.value = -1
  failed.value = false
  if (!activeKind.value) return
  if (!canEdit.value || !kinds.value.some(kind => kind.key === activeKind.value)) return closePicker()
  pending.value = true
  timer = setTimeout(() => search(), Math.max(0, props.debounceMs))
})
watch(kinds, () => { if (activeKind.value && !kinds.value.some(kind => kind.key === activeKind.value)) closePicker() }, { deep: true })
watch(model, () => { if (activeKind.value && selection.source !== model.value) closePicker() })
onBeforeUnmount(stopSearch)

async function replaceSelection(text: string, selectedStart = text.length, selectedEnd = selectedStart) {
  if (!canEdit.value) return
  if (selection.source !== model.value) selection = { start: model.value.length, end: model.value.length, source: model.value }
  const start = selection.start
  model.value = model.value.slice(0, start) + text + model.value.slice(selection.end)
  closePicker(false)
  if (mode.value === 'preview') mode.value = 'write'
  await nextTick()
  textarea.value?.focus()
  textarea.value?.setSelectionRange(start + selectedStart, start + selectedEnd)
  captureSelection()
}
function insertText(text: string) {
  captureSelection()
  return replaceSelection(text)
}
function format(prefix: string, suffix = '') {
  captureSelection()
  const text = model.value.slice(selection.start, selection.end) || labels.value.sample
  return replaceSelection(`${prefix}${text}${suffix}`, prefix.length, prefix.length + text.length)
}
function choose(item: MoeEditorEntity) {
  if (!canEdit.value || !activeKind.value || !props.serializeEntity || selection.source !== model.value) return
  try { return replaceSelection(props.serializeEntity(item, activeKind.value)) }
  catch { insertFailed.value = true }
}
function searchKeydown(event: KeyboardEvent) {
  if (event.isComposing || event.keyCode === 229) return
  if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); closePicker(); return }
  if (event.key === 'Enter') { event.preventDefault(); if (!pending.value && activeIndex.value >= 0) choose(items.value[activeIndex.value]!); return }
  if (pending.value || !items.value.length) return
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + (event.key === 'ArrowDown' ? 1 : -1) + items.value.length) % items.value.length
    nextTick(() => searchInput.value?.ownerDocument.getElementById(`${id}-result-${activeIndex.value}`)?.scrollIntoView({ block: 'nearest' }))
  }
}
defineExpose({ focus: () => textarea.value?.focus(), insertText })
</script>

<template>
  <div class="moe-field moe-markdown-editor" :data-disabled="disabled || undefined">
    <label :id="`${id}-label`" :for="`${id}-source`" class="moe-label">{{ label }}</label>
    <div class="moe-markdown-frame" :data-invalid="!!error">
      <div class="moe-markdown-bar">
        <div role="group" :aria-label="labels.format" class="moe-markdown-tools">
          <Button size="sm" variant="light" :disabled="!canEdit" :aria-label="labels.heading" @click="format('\n## ')">H2</Button>
          <Button size="sm" variant="light" :disabled="!canEdit" :aria-label="labels.bold" @click="format('**', '**')"><strong>B</strong></Button>
          <Button size="sm" variant="light" :disabled="!canEdit" :aria-label="labels.italic" @click="format('*', '*')"><em>I</em></Button>
          <Button size="sm" variant="light" :disabled="!canEdit" :aria-label="labels.strike" @click="format('~~', '~~')"><s>S</s></Button>
          <Button size="sm" variant="light" :disabled="!canEdit" :aria-label="labels.quote" @click="format('\n> ')">❯</Button>
          <Button size="sm" variant="light" :disabled="!canEdit" :aria-label="labels.code" @click="format('`', '`')">&lt;/&gt;</Button>
          <Button size="sm" variant="light" :disabled="!canEdit" :aria-label="labels.list" @click="format('\n- ')">☷</Button>
          <Button size="sm" variant="light" :disabled="!canEdit" :aria-label="labels.link" @click="format('[', '](https://example.com)')">↗</Button>
          <Button v-for="kind in kinds" :key="kind.key" size="sm" variant="bordered" :disabled="!canEdit" :aria-expanded="activeKind === kind.key" :aria-controls="activeKind === kind.key ? `${id}-picker` : undefined" @click="openPicker(kind.key, $event)">{{ kind.label }}</Button>
          <slot name="actions" :insert-text="insertText" :disabled="!canEdit" />
        </div>
        <RadioGroup v-model="mode" :label="labels.mode" :options="modeOptions" variant="segmented" :disabled="disabled" />
      </div>
      <section v-if="activeKind" :id="`${id}-picker`" class="moe-markdown-picker" :aria-label="kinds.find(kind => kind.key === activeKind)?.label" @keydown="($event.key === 'Escape' && !$event.isComposing && $event.keyCode !== 229) && closePicker()">
        <div class="flex items-end gap-2">
          <div class="moe-field min-w-0 flex-1">
            <label :for="`${id}-search`" class="moe-label">{{ labels.search }}</label>
            <input :id="`${id}-search`" ref="searchInput" v-model="query" type="search" autocomplete="off" class="moe-input moe-control moe-focus" role="combobox" aria-autocomplete="list" aria-expanded="true" :aria-controls="`${id}-results`" :aria-activedescendant="activeIndex >= 0 ? `${id}-result-${activeIndex}` : undefined" @keydown="searchKeydown">
          </div>
          <Button size="sm" variant="light" @click="closePicker()">{{ labels.close }}</Button>
        </div>
        <p v-if="pending" role="status" class="moe-description">{{ labels.loading }}</p>
        <div v-if="failed" role="alert" class="moe-error"><span>{{ labels.searchError }}</span> <Button size="sm" variant="light" @click="search(retryCursor)">{{ labels.retry }}</Button></div>
        <p v-if="insertFailed" role="alert" class="moe-error">{{ labels.insertError }}</p>
        <ul :id="`${id}-results`" role="listbox" :aria-label="labels.results" :aria-busy="pending" class="moe-markdown-results">
          <li v-for="(item, index) in items" :id="`${id}-result-${index}`" :key="item.key" role="option" :aria-selected="activeIndex === index" :data-active="activeIndex === index" :aria-disabled="pending || undefined" class="moe-markdown-result" @mousemove="activeIndex = index" @mousedown.prevent @click="!pending && choose(item)">
            <slot name="entity" :item="item" :kind="activeKind"><strong>{{ item.label }}</strong><span v-if="item.description" class="moe-description">{{ item.description }}</span></slot>
          </li>
        </ul>
        <p v-if="!pending && !failed && !items.length" role="status" class="moe-description">{{ labels.empty }}</p>
        <Button v-if="cursor && !failed" size="sm" variant="light" :disabled="pending" @click="search(cursor)">{{ labels.more }}</Button>
      </section>
      <div class="moe-markdown-body" :data-mode="mode">
        <textarea v-if="mode !== 'preview'" :id="`${id}-source`" ref="textarea" v-model="model" :rows="rows" :placeholder="placeholder" :readonly="readonly" :disabled="disabled" :aria-labelledby="`${id}-label`" :aria-invalid="!!error" :aria-describedby="error ? `${id}-error` : description ? `${id}-description` : undefined" class="moe-markdown-source moe-focus moe-disabled" @select="captureSelection" @keyup="captureSelection" @mouseup="captureSelection" @blur="captureSelection" />
        <section v-if="mode !== 'write'" :aria-label="labels.previewRegion" class="moe-markdown-preview">
          <slot name="preview" :source="model"><p class="moe-description">{{ labels.previewFallback }}</p><pre class="whitespace-pre-wrap break-words">{{ model }}</pre></slot>
        </section>
      </div>
      <div class="moe-markdown-footer">{{ count }}</div>
    </div>
    <p v-if="error" :id="`${id}-error`" role="alert" class="moe-description moe-error">{{ error }}</p>
    <p v-else-if="description" :id="`${id}-description`" class="moe-description">{{ description }}</p>
  </div>
</template>
