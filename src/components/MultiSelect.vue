<script setup lang="ts">
import { useId } from 'vue'
import { MoeComboboxRoot as Root, MoeComboboxAnchor as Anchor, MoeComboboxInput as Input, MoeComboboxTrigger as Trigger, MoeComboboxPortal as Portal, MoeComboboxContent as Content, MoeComboboxViewport as Viewport, MoeComboboxItem as Item, MoeComboboxItemIndicator as Indicator, MoeComboboxEmpty as Empty } from '../primitives'
import type { MoeOption } from '../types'
const props = withDefaults(defineProps<{ label: string; options: MoeOption[]; placeholder?: string; disabled?: boolean; name?: string; emptyLabel?: string }>(), { placeholder: '搜索并选择多个选项', emptyLabel: '没有匹配选项' })
const value = defineModel<string[]>({ default: () => [] })
const id = useId()
</script>
<template><div class="moe-field"><label :for="id" class="moe-label">{{ label }}</label><Root v-model="value" multiple :disabled="disabled" :name="name"><Anchor class="moe-multi-anchor"><Input :id="id" :placeholder="placeholder" :aria-label="label" /><Trigger :aria-label="`展开${label}`">⌄</Trigger></Anchor><div class="moe-selected-tags"><span v-for="item in value" :key="item" class="moe-tag moe-tone-primary">{{ props.options.find(option => option.value === item)?.label ?? item }}<button type="button" :disabled="disabled" :aria-label="`移除 ${props.options.find(option => option.value === item)?.label ?? item}`" @click="value = value.filter(selected => selected !== item)">×</button></span></div><Portal><Content position="popper" :side-offset="6"><Viewport><Empty>{{ emptyLabel }}</Empty><Item v-for="option in options" :key="option.value" :value="option.value" :text-value="option.label" :disabled="option.disabled"><span>{{ option.label }}</span><Indicator aria-hidden="true">✓</Indicator></Item></Viewport></Content></Portal></Root></div></template>
