import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ExpandedShowcase from '../story-fixtures/ExpandedShowcase.vue'
const meta = { title: 'Pages/Expanded library', component: ExpandedShowcase, tags: ['autodocs'] } satisfies Meta<typeof ExpandedShowcase>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
