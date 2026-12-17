import type { Preview } from '@storybook/vue3-vite'
import '../src/styles.css'
import Provider from '../src/components/Provider.vue'
import { createMoeTheme } from '../src/theme'

const preview: Preview = {
  globalTypes: { theme: { toolbar: { icon: 'circlehollow', items: ['light', 'dark'] } }, density: { toolbar: { icon: 'expand', items: ['comfortable', 'compact'] } }, seed: { toolbar: { icon: 'paintbrush', items: ['#24796f', '#4169e1', '#8246af', '#bd651c'] } } },
  initialGlobals: { theme: 'light', density: 'comfortable', seed: '#24796f' },
  decorators: [(story, context) => {
    document.documentElement.dataset.theme = context.globals.theme
    document.documentElement.dataset.density = context.globals.density
    const theme = createMoeTheme({ seed: context.globals.seed })
    for (const [key, value] of Object.entries(theme[context.globals.theme === 'dark' ? 'dark' : 'light'])) document.documentElement.style.setProperty(key, value)
    return { components: { story, Provider }, template: '<Provider><div class="bg-background p-6 text-foreground"><story /></div></Provider>' }
  }],
  parameters: { a11y: { test: 'error' }, options: { storySort: { order: ['Overview', 'Foundation', 'Navigation', 'Controls', 'Feedback', 'Overlays'] } } },
}
export default preview
