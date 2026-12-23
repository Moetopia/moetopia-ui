<script setup lang="ts">
import Icon from './Icon.vue'
defineProps<{ open?: boolean }>()
</script>
<template><Icon name="chevron-down" class="moe-disclosure" :data-open="open" /></template>
