import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import RadioGroup from './RadioGroup.vue'
import { expect, userEvent, waitFor, within } from 'storybook/test'

const meta = { title: 'Controls/RadioGroup', component: RadioGroup, tags: ['autodocs'], args: {"label":"资料可见性","options":[{"value":"private","label":"仅自己"},{"value":"public","label":"公开"},{"value":"team","label":"仅团队","disabled":true}]}, render: (args) => ({ components: { RadioGroup }, setup: () => ({ args, value: ref('private') }), template: '<div class="max-w-sm"><RadioGroup v-bind="args" v-model="value" /></div>' }) } satisfies Meta<typeof RadioGroup>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }
export const Segmented: Story = {
  args: { variant: 'segmented' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const user = userEvent.setup()
    const privateOption = canvas.getByRole('radio', { name: '仅自己' })
    await user.click(privateOption)
    await expect(privateOption).toBeChecked()
    await user.keyboard('{ArrowRight>}')
    await waitFor(() => expect(canvas.getByRole('radio', { name: '公开' })).toBeChecked())
    await user.keyboard('{/ArrowRight}')
    await expect(canvas.getByRole('radio', { name: '仅团队' })).toBeDisabled()
    await user.keyboard('{ArrowRight>}')
    await waitFor(() => expect(privateOption).toBeChecked())
    await user.keyboard('{/ArrowRight}')
    await expect(canvas.queryByRole('tab')).toBeNull()
  },
}
export const Pills: Story = { args: { variant: 'pills' } }
export const SegmentedDisabled: Story = { args: { variant: 'segmented', disabled: true } }
export const LongLabels: Story = {
  args: { variant: 'pills', options: [{ value: 'private', label: '默认只向自己显示的私人书架', description: '不会公开购买信息' }, { value: 'public', label: '向所有访问者公开选定内容' }] },
  decorators: [() => ({ template: '<div style="width: 280px; max-width: 100%"><story /></div>' })],
}
