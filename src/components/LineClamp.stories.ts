import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LineClamp from './LineClamp.vue'
import { synopsis } from '../story-fixtures/catalog'
const meta = { title: 'Content/LineClamp', component: LineClamp, tags: ['autodocs'], args: { text: synopsis, lines: 3 }, decorators: [() => ({ template: '<div style="max-width:480px"><story /></div>' })] } satisfies Meta<typeof LineClamp>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Short: Story = { args: { text: '简短的书籍介绍。' } }
