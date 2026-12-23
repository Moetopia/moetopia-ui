<script setup lang="ts">
import { MoeAlertDialogRoot as Root, MoeAlertDialogTrigger as Trigger, MoeAlertDialogPortal as Portal, MoeAlertDialogOverlay as Overlay, MoeAlertDialogContent as Content, MoeAlertDialogTitle as Title, MoeAlertDialogDescription as Description } from '../primitives'
import Button from './Button.vue'
withDefaults(defineProps<{ title: string; description: string; confirmLabel?: string; cancelLabel?: string; pending?: boolean; closeOnConfirm?: boolean }>(), { confirmLabel: '确认', cancelLabel: '取消', closeOnConfirm: true })
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ confirm: []; cancel: [] }>()
</script>
<template><Root v-model:open="open"><Trigger v-if="$slots.trigger" as-child><slot name="trigger" /></Trigger><Portal><Overlay /><Content><Title>{{ title }}</Title><Description>{{ description }}</Description><slot /><div class="moe-actions"><Button variant="bordered" :disabled="pending" @click="open = false; emit('cancel')">{{ cancelLabel }}</Button><Button :loading="pending" @click="emit('confirm'); closeOnConfirm && (open = false)">{{ confirmLabel }}</Button></div></Content></Portal></Root></template>
