<script setup lang="ts">
import { ref } from 'vue'
import Input from './Input.vue'
import Button from './Button.vue'
const props = withDefaults(defineProps<{ pageCount: number; label?: string }>(), { label: '跳转页数' })
const page = defineModel<number>('page', { default: 1 })
const input = ref('')
function jump() { const value = Number(input.value); if (Number.isInteger(value) && value >= 1 && value <= props.pageCount) { page.value = value; input.value = '' } }
</script>
<template><div class="moe-pagination-jump"><Input v-model="input" type="text" inputmode="numeric" pattern="[0-9]*" :label="label" :min="1" :max="pageCount" @keydown.enter.prevent="jump" /><Button variant="bordered" @click="jump">跳转</Button></div></template>
