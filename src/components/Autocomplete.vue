<script setup lang="ts">
import { useId } from 'vue'
import { MoeAutocompleteRoot as Root, MoeAutocompleteAnchor as Anchor, MoeAutocompleteInput as Input, MoeAutocompletePortal as Portal, MoeAutocompleteContent as Content, MoeAutocompleteViewport as Viewport, MoeAutocompleteItem as Item, MoeAutocompleteEmpty as Empty } from '../primitives'
import type { MoeOption } from '../types'
withDefaults(defineProps<{ label: string; options: MoeOption[]; placeholder?: string; disabled?: boolean; name?: string }>(), { placeholder: '输入或选择建议' })
const value = defineModel<string>({ default: '' })
const id = useId()
</script>
<template><div class="moe-field"><label :for="id" class="moe-label">{{ label }}</label><Root v-model="value" :disabled="disabled" :name="name"><Anchor><Input :id="id" :placeholder="placeholder" :aria-label="label" class="w-full" /></Anchor><Portal><Content position="popper" align="start" :side-offset="6"><Viewport><Empty>没有匹配建议，可继续输入</Empty><Item v-for="option in options" :key="option.value" :value="option.value" :text-value="option.label" :disabled="option.disabled">{{ option.label }}</Item></Viewport></Content></Portal></Root></div></template>
