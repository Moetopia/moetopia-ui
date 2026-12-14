import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test'
import MarkdownEditor from './MarkdownEditor.vue'
import Button from './Button.vue'
import type { MoeEditorEntitySearch } from '../editor'

const entities = [{ key: 'intro', label: 'Introduction', description: '入门文档' }, { key: 'guide', label: 'Guide', description: '使用指南' }]
const searchEntities: MoeEditorEntitySearch = async ({ query }) => ({ items: entities.filter(item => !query || item.label.toLowerCase().includes(query.toLowerCase())) })
const meta = {
  title: 'Content/MarkdownEditor', component: MarkdownEditor, tags: ['autodocs'],
  args: { label: '正文', modelValue: 'Hello world', debounceMs: 0, entityKinds: [{ key: 'docs', label: '引用文档' }], searchEntities, serializeEntity: (item, kind) => `[[${kind}:${item.key}]] ` },
  render: args => ({
    components: { MarkdownEditor }, setup: () => ({ args, source: ref(args.modelValue) }),
    template: '<MarkdownEditor v-bind="args" v-model="source"><template #preview="{ source: text }"><p data-testid="injected-preview">{{ text }}</p></template></MarkdownEditor>',
  }),
} satisfies Meta<typeof MarkdownEditor>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    const source = canvas.getByRole('textbox', { name: '正文' }) as HTMLTextAreaElement
    source.focus()
    source.setSelectionRange(6, 11)
    await fireEvent.select(source)
    await user.click(canvas.getByRole('button', { name: '加粗' }))
    await waitFor(() => expect(source).toHaveValue('Hello **world**'))
    await expect(source).toHaveFocus()
    await user.click(canvas.getByRole('radio', { name: '预览' }))
    await waitFor(() => expect(canvas.queryByRole('textbox', { name: '正文' })).toBeNull())
    await expect(canvas.getByTestId('injected-preview')).toHaveTextContent('Hello **world**')
  },
}
export const EntityInjection: Story = {
  args: { modelValue: 'before after' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    const source = canvas.getByRole('textbox', { name: '正文' }) as HTMLTextAreaElement
    source.focus(); source.setSelectionRange(7, 7)
    await fireEvent.select(source)
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    const input = canvas.getByRole('combobox', { name: '搜索引用' })
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(2))
    await expect(input).toHaveFocus()
    await fireEvent.keyDown(input, { key: 'Enter', isComposing: true })
    await expect(input).toBeVisible()
    await user.keyboard('{ArrowDown}{Enter}')
    await waitFor(() => expect(source).toHaveValue('before [[docs:guide]] after'))
    await expect(source).toHaveFocus()
    await expect(canvas.queryByRole('combobox')).toBeNull()
  },
}
export const ErrorAndRetry: Story = {
  render: args => ({
    components: { MarkdownEditor },
    setup() { let attempts = 0; return { args, source: ref('保留原文'), search: async () => { if (++attempts === 1) throw new Error('secret-must-not-be-displayed'); return { items: entities } } } },
    template: '<MarkdownEditor v-bind="args" v-model="source" :search-entities="search" />',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    await waitFor(() => expect(canvas.getByRole('alert')).toHaveTextContent('搜索失败'))
    await expect(canvas.queryByText('secret-must-not-be-displayed')).toBeNull()
    await user.click(canvas.getByRole('button', { name: '重试' }))
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(2))
    await user.click(canvas.getByRole('button', { name: '关闭搜索' }))
    await waitFor(() => expect(canvas.getByRole('button', { name: '引用文档' })).toHaveFocus())
    await expect(canvas.getByRole('textbox', { name: '正文' })).toHaveValue('保留原文')
  },
}
export const AsyncSafety: Story = {
  render: args => ({
    components: { MarkdownEditor },
    setup() {
      const completed = ref<string[]>([])
      const started = ref<string[]>([])
      const aborted = ref(0)
      const search: MoeEditorEntitySearch = async ({ query, signal }) => {
        started.value.push(query)
        signal.addEventListener('abort', () => aborted.value++, { once: true })
        await new Promise(resolve => setTimeout(resolve, query === 'slow' ? 120 : 5))
        completed.value.push(query)
        return { items: [{ key: query || 'initial', label: query || 'initial' }] }
      }
      return { args, source: ref('正文保持'), search, completed, started, aborted }
    },
    template: '<MarkdownEditor v-bind="args" v-model="source" :search-entities="search" /><output aria-label="已开始查询">{{ started.join(",") }}</output><output aria-label="已完成查询">{{ completed.join(",") }}</output><output aria-label="已取消请求">{{ aborted }}</output>',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    const input = canvas.getByRole('combobox')
    await user.type(input, 'slow')
    await waitFor(() => expect(canvas.getByRole('status', { name: '已开始查询' })).toHaveTextContent('slow'))
    await waitFor(() => expect(canvas.getByRole('status', { name: '已取消请求' })).not.toHaveTextContent('0'))
    await user.clear(input)
    await user.type(input, 'fast')
    await waitFor(() => expect(canvas.getByRole('option', { name: 'fast' })).toBeVisible())
    await waitFor(() => expect(canvas.getByRole('status', { name: '已完成查询' })).toHaveTextContent('slow'))
    await expect(canvas.queryByRole('option', { name: 'slow' })).toBeNull()
    await user.keyboard('{Escape}')
    await waitFor(() => expect(canvas.queryByRole('combobox')).toBeNull())
    await expect(canvas.getByRole('textbox', { name: '正文' })).toHaveValue('正文保持')
  },
}
export const Pagination: Story = {
  args: { searchEntities: async ({ cursor }) => cursor ? { items: entities } : { items: entities.slice(0, 1), nextCursor: 'next' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(1))
    await user.click(canvas.getByRole('button', { name: '加载更多' }))
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(2))
    await expect(canvas.queryByRole('button', { name: '加载更多' })).toBeNull()
  },
}
export const ExternalUpdate: Story = {
  render: args => ({
    components: { MarkdownEditor, Button }, setup: () => ({ args, source: ref('初始正文') }),
    template: '<MarkdownEditor v-bind="args" v-model="source" /><Button @click="source = \'服务器新正文\'">外部更新正文</Button>',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(2))
    await user.click(canvas.getByRole('button', { name: '外部更新正文' }))
    await waitFor(() => expect(canvas.queryByRole('combobox')).toBeNull())
    await expect(canvas.getByRole('textbox', { name: '正文' })).toHaveValue('服务器新正文')
  },
}
export const Empty: Story = { args: { searchEntities: async () => ({ items: [] }) } }
export const Lifecycle: Story = {
  render: args => ({
    components: { MarkdownEditor, Button },
    setup() {
      const visible = ref(true)
      const started = ref(0)
      const aborted = ref(0)
      const submits = ref(0)
      const search: MoeEditorEntitySearch = ({ signal }) => new Promise(resolve => {
        started.value++
        signal.addEventListener('abort', () => { aborted.value++; resolve({ items: [] }) }, { once: true })
      })
      return { args, visible, started, aborted, submits, search }
    },
    template: '<form @submit.prevent="submits++"><MarkdownEditor v-if="visible" v-bind="args" :search-entities="search" /><Button @click="visible = false">移除编辑器</Button></form><output aria-label="请求已开始">{{ started }}</output><output aria-label="请求已取消">{{ aborted }}</output><output aria-label="表单提交次数">{{ submits }}</output>',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    await waitFor(() => expect(canvas.getByRole('status', { name: '请求已开始' })).toHaveTextContent('1'))
    const input = canvas.getByRole('combobox')
    await user.keyboard('{Enter}')
    await expect(canvas.getByRole('status', { name: '表单提交次数' })).toHaveTextContent('0')
    await fireEvent.keyDown(input, { key: 'Escape', isComposing: true })
    await expect(input).toBeVisible()
    await user.click(canvas.getByRole('button', { name: '移除编辑器' }))
    await waitFor(() => expect(canvas.getByRole('status', { name: '请求已取消' })).toHaveTextContent('1'))
    await expect(canvas.queryByRole('combobox')).toBeNull()
  },
}
export const SerializeFailure: Story = {
  args: { serializeEntity: () => { throw new Error('secret-must-not-be-displayed') } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    await user.click(canvas.getByRole('button', { name: '引用文档' }))
    await waitFor(() => expect(canvas.getAllByRole('option')).toHaveLength(2))
    await user.keyboard('{Enter}')
    await waitFor(() => expect(canvas.getByRole('alert')).toHaveTextContent('无法插入所选引用'))
    await expect(canvas.getByRole('textbox', { name: '正文' })).toHaveValue('Hello world')
    await expect(canvas.queryByText('secret-must-not-be-displayed')).toBeNull()
  },
}
export const Readonly: Story = { args: { readonly: true } }
export const Disabled: Story = { args: { disabled: true } }
export const SafeFallback: Story = { args: { modelValue: '<img src=x onerror="alert(1)"> **纯文本**', entityKinds: [] }, render: args => ({ components: { MarkdownEditor }, setup: () => ({ args }), template: '<MarkdownEditor v-bind="args" />' }) }
export const Narrow: Story = { decorators: [() => ({ template: '<div style="width:280px;max-width:100%"><story /></div>' })] }
