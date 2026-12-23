<script setup lang="ts">
import { guardMoeOverlayBranch } from '../overlay-branches'
import { useMoeThemeAttributes } from "../theme-context"
const moeThemeAttributes = useMoeThemeAttributes()
import { DropdownMenuRoot, DropdownMenuTrigger, DropdownMenuPortal, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel } from 'reka-ui'
import type { MoeMenuItem } from '../types'
import Icon from './Icon.vue'
withDefaults(defineProps<{ label: string; items: MoeMenuItem[]; heading?: string; align?: 'start' | 'center' | 'end' }>(), { align: 'end' })
const open = defineModel<boolean>('open', { default: false })
defineEmits<{ select: [item: MoeMenuItem] }>()
</script>
<template><DropdownMenuRoot v-model:open="open"><DropdownMenuTrigger as-child><slot /></DropdownMenuTrigger><DropdownMenuPortal><DropdownMenuContent @pointer-down-outside="guardMoeOverlayBranch" @focus-outside="guardMoeOverlayBranch" :style="moeThemeAttributes.style" :data-theme="moeThemeAttributes['data-theme']" :data-density="moeThemeAttributes['data-density']" :aria-label="label" :align="align" :side-offset="8" class="moe-popup moe-popover moe-dropdown"><DropdownMenuLabel v-if="$slots.header" class="moe-menu-header"><slot name="header" /></DropdownMenuLabel><DropdownMenuLabel v-else-if="heading" class="moe-menu-heading">{{ heading }}</DropdownMenuLabel><template v-for="(item, index) in items" :key="item.id"><DropdownMenuSeparator v-if="item.separatorBefore && index > 0" class="moe-menu-separator" /><DropdownMenuItem :disabled="item.disabled" class="moe-menu-item" :data-danger="item.danger" @select="$emit('select', item)"><Icon v-if="item.icon" :name="item.icon" /><span class="min-w-0 flex-1"><span class="block">{{ item.label }}</span><span v-if="item.description" class="moe-description block">{{ item.description }}</span></span><kbd v-if="item.shortcut" class="moe-menu-shortcut">{{ item.shortcut }}</kbd></DropdownMenuItem></template></DropdownMenuContent></DropdownMenuPortal></DropdownMenuRoot></template>
