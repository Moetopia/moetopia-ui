<script setup lang="ts">
import Button from './Button.vue'
import Dropdown from './Dropdown.vue'
import Icon from './Icon.vue'
import type { MoeMenuItem } from '../types'
withDefaults(defineProps<{ label: string; items: MoeMenuItem[]; menuLabel?: string; disabled?: boolean }>(), { menuLabel: '更多操作' })
defineEmits<{ action: []; select: [item: MoeMenuItem] }>()
</script>
<template><div class="moe-split-button"><Button :disabled="disabled" @click="$emit('action')">{{ label }}</Button><Dropdown :label="menuLabel" :items="items" @select="$emit('select', $event)"><Button :disabled="disabled" icon-only :aria-label="menuLabel"><Icon name="chevron-down" /></Button></Dropdown></div></template>
