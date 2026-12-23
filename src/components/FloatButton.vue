<script setup lang="ts">
import Button from './Button.vue'
import Icon from './Icon.vue'
defineProps<{ label: string }>()
</script>
<template><Button class="moe-float-button" icon-only :aria-label="label"><slot><Icon name="plus" /></slot></Button></template>
