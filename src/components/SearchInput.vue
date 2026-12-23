<script setup lang="ts">
import Input from './Input.vue'
import Button from './Button.vue'
import Icon from './Icon.vue'
withDefaults(defineProps<{ label: string; disabled?: boolean; clearLabel?: string }>(), { clearLabel: '清除搜索' })
const value = defineModel<string>({ default: '' })
</script>
<template><Input v-model="value" type="search" :label="label" :disabled="disabled"><template #trailing><Button v-if="value" icon-only size="sm" variant="light" :disabled="disabled" :aria-label="clearLabel" @click="value = ''"><Icon name="close" /></Button></template></Input></template>
