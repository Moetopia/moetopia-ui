import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, within } from 'storybook/test'
import Currency from './Currency.vue'

const meta = { title: 'Content/Currency', component: Currency, tags: ['autodocs'], args: { amount: '1234.56', currency: 'CNY', locale: 'zh-CN' } } satisfies Meta<typeof Currency>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const ExactNegative: Story = { args: { amount: '-9007199254740993.01234567890123456789', currency: 'TWD', locale: 'en-US' }, play: async ({ canvasElement }) => { await expect(within(canvasElement).getByText(/9,007,199,254,740,993\.01234567890123456789/)).toBeVisible() } }
export const Zero: Story = { args: { amount: 0, currency: 'JPY' } }
export const Unknown: Story = { args: { amount: null } }
export const Invalid: Story = { args: { amount: 'not-an-amount' } }
export const German: Story = { args: { amount: '1234.5678', currency: 'EUR', locale: 'de-DE' } }
export const DecorativeIcon: Story = { render: args => ({ components: { Currency }, setup: () => ({ args }), template: '<Currency v-bind="args"><template #icon>◇</template></Currency>' }) }
