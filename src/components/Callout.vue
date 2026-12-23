<script setup lang="ts">
import type { MoeColor, MoeIconName } from '../types'
import Icon from './Icon.vue'
withDefaults(defineProps<{ title?: string; color?: MoeColor; icon?: MoeIconName | false }>(), { color: 'info', icon: 'inbox' })
</script>
<template><aside role="note" class="moe-callout" :class="`moe-tone-${color}`"><Icon v-if="icon" :name="icon" class="size-5 shrink-0" /><div><p v-if="title" class="font-semibold">{{ title }}</p><slot /></div></aside></template>
