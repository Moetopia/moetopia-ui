<script setup lang="ts">
import { ConfigProvider, type ConfigProviderProps } from 'reka-ui'
import { computed, onMounted, onUnmounted, provide, ref, watch } from 'vue'
import type { MoeTheme, MoeThemeMode, MoeDensity, MoePattern } from '../theme'
import { defaultMoeTheme, moeThemeKey, useMoeTheme } from '../theme-context'
const zhTranslations: NonNullable<ConfigProviderProps['translations']> = {
  calendarLabel: '日期选择',
  calendarPrev: '上一页',
  calendarNext: '下一页',
  carouselRoleDescription: '轮播',
  carouselSlideRoleDescription: '幻灯片',
  carouselSlideLabel: '第 {index} 项，共 {total} 项',
  carouselPrev: '上一张',
  carouselNext: '下一张',
  carouselIndicatorGroup: '选择要显示的幻灯片',
  carouselIndicator: '前往第 {index} 张',
  carouselIndicatorTab: '第 {index} 张',
  carouselStopRotation: '暂停轮播',
  carouselStartRotation: '开始轮播',
  colorAreaRoleDescription: '颜色选择器',
  colorAreaThumbRoleDescription: '颜色滑块',
  colorChannelRed: '红色',
  colorChannelGreen: '绿色',
  colorChannelBlue: '蓝色',
  colorChannelHue: '色相',
  colorChannelSaturation: '饱和度',
  colorChannelLightness: '亮度',
  colorChannelBrightness: '明度',
  colorChannelAlpha: '不透明度',
  colorSwatchRoleDescription: '色板',
  colorSwatchTransparent: '透明',
  comboboxTrigger: '展开选项',
  dateFieldDay: '日',
  dateFieldMonth: '月',
  dateFieldYear: '年',
  dateFieldHour: '时',
  dateFieldMinute: '分',
  dateFieldSecond: '秒',
  dateFieldDayPeriod: '上午/下午',
  dateFieldTimeZoneName: '时区',
  dateFieldEra: '纪元',
  dateFieldEmpty: '空',
  editableInput: '可编辑输入框',
  editableEdit: '编辑',
  editableSubmit: '保存',
  editableCancel: '取消',
  monthPickerLabel: '月份选择',
  monthPickerPrev: '上一年',
  monthPickerNext: '下一年',
  numberFieldRoleDescription: '数字输入框',
  numberFieldIncrement: '增加',
  numberFieldDecrement: '减少',
  paginationLabel: '分页',
  paginationFirst: '第一页',
  paginationPrev: '上一页',
  paginationNext: '下一页',
  paginationLast: '最后一页',
  paginationPage: '第 {page} 页',
  pinInputLabel: '验证码输入',
  pinInputLabelIndexed: '第 {index} 位，共 {total} 位',
  sliderMinimum: '最小值',
  sliderMaximum: '最大值',
  sliderValue: '第 {index} 个值，共 {total} 个',
  sliderAreaRoleDescription: '二维滑块',
  stepperLabel: '步骤进度',
  stepperAnnouncement: '第 {step} 步，共 {total} 步',
  tagGroupRemove: '移除',
  toastLabel: '通知',
  toastViewportLabel: '通知 ({hotkey})',
  yearPickerLabel: '年份选择',
  yearPickerPrev: '上一页',
  yearPickerNext: '下一页',
}
const props = withDefaults(defineProps<{ locale?: string; theme?: MoeTheme; mode?: MoeThemeMode; density?: MoeDensity; pattern?: MoePattern; translations?: ConfigProviderProps['translations'] }>(), { locale: 'zh-CN' })
const resolvedTranslations = computed(() => props.locale.toLowerCase().startsWith('zh') ? { ...zhTranslations, ...props.translations } : props.translations)
const parent = useMoeTheme()
const systemDark = ref(false)
const rootMode = ref<'light' | 'dark'>('light')
let media: MediaQueryList | undefined
let observer: MutationObserver | undefined
const update = () => { systemDark.value = media?.matches ?? false }
onMounted(() => {
  const sync = () => { rootMode.value = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light' }
  sync()
  observer = new MutationObserver(sync)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  watch(() => props.mode, mode => {
    media?.removeEventListener('change', update)
    media = undefined
    if (mode === 'system') { media = window.matchMedia('(prefers-color-scheme: dark)'); update(); media.addEventListener('change', update) }
  }, { immediate: true })
})
onUnmounted(() => { media?.removeEventListener('change', update); observer?.disconnect() })
const context = computed(() => {
  const mode = props.mode === 'system' ? systemDark.value ? 'dark' as const : 'light' as const : props.mode ?? parent.value.mode ?? rootMode.value
  const theme = props.theme ?? parent.value.theme
  const variables = theme ? theme[mode] : props.mode ? defaultMoeTheme[mode] : parent.value.variables
  return { mode, theme, density: props.density ?? parent.value.density, pattern: props.pattern ?? parent.value.pattern, variables: { ...variables, 'color-scheme': mode } }
})
provide(moeThemeKey, context)
</script>
<template><ConfigProvider :locale="locale" :translations="resolvedTranslations" :scroll-body="{ padding: 0, margin: 0 }"><div style="display: contents" :style="context.variables" :data-theme="context.mode" :data-density="context.density" :data-pattern="context.pattern"><slot /></div></ConfigProvider></template>
