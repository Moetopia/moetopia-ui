<script setup lang="ts">
import { MoeDrawerRoot as Root, MoeDrawerTrigger as Trigger, MoeDrawerPortal as Portal, MoeDrawerBackdrop as Backdrop, MoeDrawerPopup as Popup, MoeDrawerHandle as Handle, MoeDrawerTitle as Title, MoeDrawerDescription as Description, MoeDrawerClose as Close } from '../primitives'
import Button from './Button.vue'
defineProps<{ title: string; description?: string }>()
const open = defineModel<boolean>('open', { default: false })
</script>
<template><Root v-model:open="open"><Trigger v-if="$slots.trigger" as-child><slot name="trigger" /></Trigger><Portal><Backdrop /><Popup :aria-describedby="description ? undefined : ''"><Handle /><Title>{{ title }}</Title><Description v-if="description">{{ description }}</Description><div class="py-4"><slot /></div><Close as-child><Button variant="bordered">关闭</Button></Close></Popup></Portal></Root></template>
