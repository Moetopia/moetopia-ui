import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent, within } from 'storybook/test'
import Carousel from './Carousel.vue'
import { galleryItems } from '../story-fixtures/catalog'
const meta = { title: 'Media/Carousel', component: Carousel, tags: ['autodocs'], args: { label: '游戏截图', items: galleryItems }, decorators: [() => ({ template: '<div style="max-width:720px"><story /></div>' })] } satisfies Meta<typeof Carousel>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { play: async ({ canvasElement }) => { const canvas = within(canvasElement); await expect(canvas.getByRole('button', { name: '上一张' })).toBeDisabled(); await userEvent.click(canvas.getByRole('button', { name: '下一张' })); await expect(canvas.getByRole('img', { name: galleryItems[1]!.alt })).toBeVisible() } }
export const Empty: Story = { args: { items: [] } }
export const Single: Story = { args: { items: galleryItems.slice(0, 1) } }
