<script setup lang="ts">
import Button from './Button.vue'
import Icon from './Icon.vue'
import type { MoeColor } from '../types'
withDefaults(defineProps<{ title: string; description?: string; color?: MoeColor; dismissible?: boolean; closeLabel?: string; announce?: boolean }>(), { color: 'info', closeLabel: '关闭通知' })
const open = defineModel<boolean>('open', { default: true })
</script>
<template><Transition name="moe-float"><div v-if="open" class="moe-banner" :class="`moe-tone-${color}`" :role="announce ? 'status' : undefined"><div><strong>{{ title }}</strong><p v-if="description" class="moe-description">{{ description }}</p><slot /></div><slot name="actions" /><Button v-if="dismissible" icon-only variant="light" :aria-label="closeLabel" @click="open = false"><Icon name="close" /></Button></div></Transition></template>
