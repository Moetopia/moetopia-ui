<script setup lang="ts">
import { guardMoeOverlayBranch } from '../overlay-branches'
import { useMoeThemeAttributes } from "../theme-context"
const moeThemeAttributes = useMoeThemeAttributes()
import { PopoverRoot, PopoverTrigger, PopoverPortal, PopoverContent, PopoverClose } from 'reka-ui'
import Button from './Button.vue'
import Icon from './Icon.vue'
withDefaults(defineProps<{ label: string; align?: 'start' | 'center' | 'end'; side?: 'top' | 'right' | 'bottom' | 'left'; closeLabel?: string; width?: 'md' | 'auto' }>(), { align: 'center', side: 'bottom', closeLabel: '关闭', width: 'md' })
const open = defineModel<boolean>('open', { default: false })
</script>
<template>
  <PopoverRoot v-model:open="open">
    <PopoverTrigger as-child><slot name="trigger" /></PopoverTrigger>
    <PopoverPortal>
      <PopoverContent @pointer-down-outside="guardMoeOverlayBranch" @focus-outside="guardMoeOverlayBranch" :style="moeThemeAttributes.style" :data-theme="moeThemeAttributes['data-theme']" :data-density="moeThemeAttributes['data-density']" :side="side" :align="align" :side-offset="8" class="moe-popup moe-popover max-w-[calc(100vw-24px)] p-4" :class="width === 'auto' ? 'w-auto min-w-[280px]' : 'w-80'">
        <div class="mb-3 flex items-center justify-between gap-3">
          <p class="text-sm font-semibold">{{ label }}</p>
          <PopoverClose as-child><Button size="sm" icon-only variant="light" color="default" :aria-label="closeLabel"><Icon name="close" /></Button></PopoverClose>
        </div>
        <slot :close="() => open = false" />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
