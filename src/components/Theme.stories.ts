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
