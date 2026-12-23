<script setup lang="ts">
import Button from './Button.vue'
import Icon from './Icon.vue'
withDefaults(defineProps<{ label?: string }>(), { label: '切换侧栏' })
const collapsed = defineModel<boolean>('collapsed', { default: false })
</script>
<template><Button icon-only variant="light" :aria-label="label" :aria-expanded="!collapsed" @click="collapsed = !collapsed"><Icon name="menu" /></Button></template>
