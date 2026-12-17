<script setup lang="ts">
import { useId } from 'vue'
import Button from './Button.vue'
withDefaults(defineProps<{ label?: string; hideLabel?: string }>(), { label: '显示剧透内容', hideLabel: '隐藏剧透内容' })
const revealed = defineModel<boolean>('revealed', { default: false })
const id = useId()
</script>
<template><div class="moe-spoiler"><Button variant="flat" :aria-expanded="revealed" :aria-controls="id" @click="revealed = !revealed">{{ revealed ? hideLabel : label }}</Button><div v-show="revealed" :id="id" class="moe-spoiler-content" :inert="!revealed || undefined"><slot /></div></div></template>
