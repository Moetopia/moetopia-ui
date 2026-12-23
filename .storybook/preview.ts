import type { Preview } from '@storybook/vue3-vite'
import '../src/styles.css'
import Provider from '../src/components/Provider.vue'
import { createMoeTheme } from '../src/theme'

const preview: Preview = {
  globalTypes: {
    theme: { toolbar: { icon: 'circlehollow', items: ['dark', 'light'] } },
    density: { toolbar: { icon: 'expand', items: ['comfortable', 'compact'] } },
    pattern: { toolbar: { icon: 'grid', items: ['dots', 'none'] } },
    seed: { toolbar: { icon: 'paintbrush', items: ['#39c5bb', '#24796f', '#f46685', '#3b82f6', '#8246af', '#bd651c'] } },
  },
  initialGlobals: { theme: 'dark', density: 'comfortable', pattern: 'dots', seed: '#39c5bb' },
  decorators: [(story, context) => {
    document.documentElement.dataset.theme = context.globals.theme
    document.documentElement.dataset.density = context.globals.density
    document.documentElement.dataset.pattern = context.globals.pattern
    const theme = createMoeTheme({ seed: context.globals.seed })
    for (const [key, value] of Object.entries(theme[context.globals.theme === 'dark' ? 'dark' : 'light'])) document.documentElement.style.setProperty(key, value)
    return { components: { story, Provider }, template: '<Provider><div class="min-h-screen bg-background p-6 text-foreground" :data-pattern="pattern"><story /></div></Provider>', setup: () => ({ pattern: context.globals.pattern }) }
  }],
  parameters: { a11y: { test: 'error' }, options: { storySort: { order: ['Overview', 'Foundation', 'Navigation', 'Controls', 'Content', 'Feedback', 'Overlays', 'Pages'] } } },
}
export default preview
