import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Component from './FileInput.vue'
import FileUpload from './FileUpload.vue'

const meta = {
  title: 'Controls/FileInput',
  component: Component,
  tags: ['autodocs'],
  args: { label: '选择图片', accept: 'image/*', description: '支持 PNG、JPG、WebP 格式。' },
  render: args => ({ components: { Component }, setup: () => ({ args }), template: '<div class="max-w-sm"><Component v-bind="args" /></div>' }),
} satisfies Meta<typeof Component>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Multiple: Story = { args: { multiple: true } }
export const Disabled: Story = { args: { disabled: true } }
export const Dropzone: Story = {
  render: () => ({
    components: { FileUpload },
    template: '<div class="max-w-md"><FileUpload label="上传封面" accept="image/*" description="支持拖拽或点击选择图片文件。" /></div>',
  }),
}
