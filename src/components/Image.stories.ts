import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Image from './Image.vue'
import Button from './Button.vue'
import { ref } from 'vue'
import { galleryItems } from '../story-fixtures/catalog'
const meta = { title: 'Media/Image', component: Image, tags: ['autodocs'], args: { ...galleryItems[0]!, eager: true }, decorators: [() => ({ template: '<div style="max-width:640px"><story /></div>' })] } satisfies Meta<typeof Image>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
export const Missing: Story = { args: { src: '' } }
export const Failed: Story = { args: { src: 'data:image/png;base64,invalid' } }
export const Decorative: Story = { args: { alt: '' } }
export const Recovery: Story = { render: () => ({ components: { Image, Button }, setup: () => ({ src: ref('data:image/png;base64,invalid'), valid: galleryItems[0]!.src }), template: '<div class="grid gap-3"><Image :src="src" alt="可恢复的封面" :width="960" :height="540" eager /><Button @click="src = valid">重新加载封面</Button></div>' }) }
export const Lifecycle: Story = { render: () => ({ components: { Image, Button }, setup: () => ({ src: ref(galleryItems[0]!.src), url: ref('') }), template: '<div class="grid gap-3"><label>资源地址<input v-model="url" class="moe-input moe-control" /></label><Button :disabled="!url" @click="src = url">加载资源</Button><Image :src="src" alt="生命周期测试封面" :width="960" :height="540" eager /></div>' }) }
