import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Lightbox from './Lightbox.vue'
import Button from './Button.vue'
import { galleryItems } from '../story-fixtures/catalog'
const meta = { title: 'Media/Lightbox', component: Lightbox, tags: ['autodocs'], args: { title: '截图浏览', items: galleryItems }, render: args => ({ components: { Lightbox, Button }, setup: () => ({ args, open: ref(false) }), template: '<Lightbox v-bind="args" v-model:open="open"><template #trigger><Button>浏览截图</Button></template></Lightbox>' }) } satisfies Meta<typeof Lightbox>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
