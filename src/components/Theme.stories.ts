import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { computed, ref } from 'vue'
import Provider from './Provider.vue'
import Button from './Button.vue'
import Select from './Select.vue'
import Dialog from './Dialog.vue'
import { createMoeTheme } from '../theme'

const meta = {
  title: 'Foundation/Dynamic theme',
  tags: ['autodocs'],
  render: () => ({
    components: { Provider, Button, Select, Dialog },
    setup: () => {
      const seed = ref('#24796f')
      const theme = computed(() => createMoeTheme({ seed: seed.value }))
      return { seed, theme, options: [{ value: 'one', label: '第一个选项' }, { value: 'two', label: '第二个选项' }] }
    },
    template: `<div class="grid gap-6"><label>主题种子 <input v-model="seed" type="color" /></label><div class="grid gap-6 md:grid-cols-2"><Provider :theme="theme" mode="light"><section class="rounded-xl bg-background p-6 text-foreground"><h2 class="mb-4 text-xl">浅色主题</h2><Button>主要操作</Button><Select label="主题下拉框" :options="options" /><Dialog title="局部主题弹窗" close-label="关闭"><template #trigger><Button variant="bordered">打开弹窗</Button></template><p>弹窗继承所属 Provider 的颜色。</p></Dialog></section></Provider><Provider :theme="theme" mode="dark" density="compact"><section class="rounded-xl bg-background p-6 text-foreground"><h2 class="mb-4 text-xl">深色紧凑主题</h2><Button>主要操作</Button><Select label="主题下拉框" :options="options" /></section></Provider></div></div>`,
  }),
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Isolation: Story = {
  render: () => ({
    components: { Provider, Button, Select, Dialog },
    setup: () => {
      const seed = ref('#24796f')
      const theme = computed(() => createMoeTheme({ seed: seed.value }))
      const mode = ref<'light' | 'dark' | 'system'>('light')
      return { theme, mode, seed, options: [{ value: 'one', label: '第一个选项' }, { value: 'two', label: '第二个选项' }] }
    },
    template: `<div class="grid gap-6"><label>模式 <select v-model="mode" aria-label="主题模式"><option>light</option><option>dark</option><option>system</option></select></label><Button @click="seed = seed === '#24796f' ? '#8246af' : '#24796f'">切换种子色</Button><Provider :theme="theme" :mode="mode"><section data-testid="theme-parent" class="rounded-xl bg-surface p-5 text-foreground"><Button>父主题操作</Button><Provider mode="dark" density="compact"><section data-testid="theme-child" class="mt-4 rounded-xl bg-surface p-5 text-foreground"><Button>嵌套主题操作</Button><Dialog title="嵌套主题弹窗" close-label="关闭"><template #trigger><Button variant="bordered">打开嵌套弹窗</Button></template><Select label="弹窗内选择" :options="options" /></Dialog></section></Provider></section></Provider></div>`,
  }),
}
export const ToneMatrix: Story = {
  render: () => ({ components: { Button }, setup: () => ({ tones: ['primary', 'secondary', 'success', 'warning', 'danger', 'info', 'default'], variants: ['solid', 'bordered', 'flat', 'light'] }), template: '<div class="grid gap-4"><div v-for="tone in tones" :key="tone" class="flex flex-wrap gap-3"><Button v-for="variant in variants" :key="variant" :color="tone" :variant="variant">{{ tone }} {{ variant }}</Button></div></div>' }),
}
