import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import StarRating from './StarRating.vue'

const meta = {
  title: 'Controls/StarRating',
  component: StarRating,
  tags: ['autodocs'],
  args: { label: '评分', max: 10, modelValue: null },
  render: args => ({
    components: { StarRating },
    setup: () => ({ args, value: ref(args.modelValue) }),
    template: '<div class="max-w-lg"><StarRating v-bind="args" v-model="value" /><output aria-label="评分值">{{ value === null ? "null" : value }}</output></div>',
  }),
} satisfies Meta<typeof StarRating>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const stars = canvas.getAllByRole('radio')
    const user = userEvent.setup()
    await expect(canvas.getByRole('status', { name: '评分值' })).toHaveTextContent('null')
    await user.click(stars[4]!)
    await expect(stars[4]!).toBeChecked()
    await user.keyboard('{ArrowRight>}')
    await waitFor(() => expect(stars[5]!).toBeChecked())
    await user.keyboard('{/ArrowRight}')
    await expect(canvas.getByRole('status', { name: '评分值' })).toHaveTextContent('6')
    await user.click(canvas.getByRole('button', { name: '清除评分' }))
    await expect(canvas.getByRole('status', { name: '评分值' })).toHaveTextContent('null')
    await waitFor(() => expect(stars[0]!).toHaveFocus())
    await expect(canvas.queryByRole('radio', { checked: true })).toBeNull()
  },
}
export const FiveStars: Story = { args: { max: 5, modelValue: 3, valueLabel: (value, max) => `${value} of ${max} stars`, emptyLabel: 'Unrated', clearLabel: 'Clear rating', label: 'Rating' } }
export const Disabled: Story = {
  args: { modelValue: 7, disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const radio of canvas.getAllByRole('radio')) await expect(radio).toBeDisabled()
    await expect(canvas.getByRole('button', { name: '清除评分' })).toBeDisabled()
    await expect(canvas.getByRole('status', { name: '评分值' })).toHaveTextContent('7')
  },
}
export const Readonly: Story = {
  args: { modelValue: 8, readonly: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('img', { name: '评分: 8 / 10' })).toBeVisible()
    await expect(canvas.queryByRole('radio')).toBeNull()
    await expect(canvas.queryByRole('button')).toBeNull()
  },
}
export const InvalidValue: Story = { args: { modelValue: 11 } }
export const Narrow: Story = { decorators: [() => ({ template: '<div style="width: 280px; max-width: 100%"><story /></div>' })] }
