import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent, within } from 'storybook/test'
import Spoiler from './Spoiler.vue'
const meta = { title: 'Content/Spoiler', component: Spoiler, tags: ['autodocs'], render: () => ({ components: { Spoiler }, template: '<Spoiler><p>终章的线索藏在第一封信中。</p><a href="#details">剧情详情</a></Spoiler>' }) } satisfies Meta<typeof Spoiler>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { play: async ({ canvasElement }) => { const canvas = within(canvasElement); await expect(canvas.queryByRole('link', { name: '剧情详情' })).toBeNull(); await userEvent.click(canvas.getByRole('button', { name: '显示剧透内容' })); await expect(canvas.getByRole('link', { name: '剧情详情' })).toBeVisible() } }
