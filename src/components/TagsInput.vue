<script setup lang="ts">
import { MoeTagsInputRoot as Root, MoeTagsInputInput as Input, MoeTagsInputItem as Item, MoeTagsInputItemText as Text, MoeTagsInputItemDelete as Delete } from '../primitives'
import Icon from './Icon.vue'
withDefaults(defineProps<{ label: string; placeholder?: string; disabled?: boolean; name?: string; max?: number }>(), { placeholder: '输入标签后按 Enter' })
const value = defineModel<string[]>({ default: () => [] })
</script>
<template><div class="moe-field"><span class="moe-label">{{ label }}</span><Root v-model="value" :disabled="disabled" :name="name" :max="max" :aria-label="label"><Item v-for="tag in value" :key="tag" :value="tag"><Text /><Delete :aria-label="`移除 ${tag}`"><Icon name="close" class="size-3" /></Delete></Item><Input :aria-label="label" :placeholder="placeholder" /></Root></div></template>
