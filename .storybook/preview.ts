import type { Preview } from '@storybook/vue3-vite'
import { create } from 'storybook/theming'
import '../src/styles.css'
import Provider from '../src/components/Provider.vue'
import { createMoeTheme } from '../src/theme'

const docsTheme = create({
  base: 'dark',
  colorPrimary: '#39c5bb',
  colorSecondary: '#39c5bb',
  appBg: '#0c0d12',
  appContentBg: '#14151c',
  appPreviewBg: '#0c0d12',
  appBorderColor: '#272936',
  appBorderRadius: 10,
  textColor: '#f3f4f6',
  textInverseColor: '#0c0d12',
  textMutedColor: '#989dad',
  barTextColor: '#989dad',
  barSelectedColor: '#39c5bb',
  barBg: '#14151c',
  inputBg: '#1b1d26',
  inputBorder: '#373b4d',
  inputTextColor: '#f3f4f6',
  inputBorderRadius: 8,
})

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
  parameters: {
    a11y: { test: 'error' },
    docs: { theme: docsTheme },
    options: { storySort: { order: ['Overview', ['首页', '快速上手', '设计规范'], 'Foundation', 'Navigation', 'Controls', 'Content', 'Feedback', 'Overlays', 'Pages', 'Library'] } },
  },
}
export default preview
