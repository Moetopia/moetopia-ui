<script setup lang="ts">
import { MoeCollapsibleRoot as Root, MoeCollapsibleTrigger as Trigger, MoeCollapsibleContent as Content } from '../primitives'
defineProps<{ label: string; disabled?: boolean }>()
const open = defineModel<boolean>('open', { default: false })
</script>
<template><Root v-model:open="open" :disabled="disabled"><Trigger>{{ label }} <span aria-hidden="true">{{ open ? '−' : '+' }}</span></Trigger><Content><div class="py-3"><slot /></div></Content></Root></template>
