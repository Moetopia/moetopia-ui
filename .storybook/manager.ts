import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

const theme = create({
  base: 'dark',
  brandTitle: 'Moetopia UI',
  brandUrl: '/',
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
  barHoverColor: '#f3f4f6',
  barBg: '#14151c',
  inputBg: '#1b1d26',
  inputBorder: '#373b4d',
  inputTextColor: '#f3f4f6',
  inputBorderRadius: 8,
})

addons.setConfig({ theme })
