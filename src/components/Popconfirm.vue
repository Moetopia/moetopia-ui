<script setup lang="ts">
import { useId } from 'vue'
import { MoePopoverRoot as Root, MoePopoverTrigger as Trigger, MoePopoverPortal as Portal, MoePopoverContent as Content } from '../primitives'
import Button from './Button.vue'
withDefaults(defineProps<{ title: string; description?: string; confirmLabel?: string; cancelLabel?: string; pending?: boolean; closeOnConfirm?: boolean }>(), { confirmLabel: '确认', cancelLabel: '取消', closeOnConfirm: true })
const open = defineModel<boolean>('open', { default: false })
const id = useId()
defineEmits<{ confirm: [] }>()
</script>
<template><Root v-model:open="open"><Trigger as-child><slot /></Trigger><Portal><Content role="dialog" :aria-labelledby="id" :aria-describedby="description ? id + '-description' : undefined" class="moe-confirm-content" :side-offset="8"><h2 :id="id" class="font-semibold">{{ title }}</h2><p v-if="description" :id="id + '-description'" class="moe-description">{{ description }}</p><div class="moe-actions"><Button variant="bordered" :disabled="pending" @click="open = false">{{ cancelLabel }}</Button><Button :loading="pending" @click="$emit('confirm'); closeOnConfirm && (open = false)">{{ confirmLabel }}</Button></div></Content></Portal></Root></template>
