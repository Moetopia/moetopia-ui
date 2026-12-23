<script setup lang="ts">
import Spinner from './Spinner.vue'
withDefaults(defineProps<{ loading: boolean; label?: string }>(), { label: '正在加载' })
</script>
<template><div class="moe-loading-container" :aria-busy="loading"><div :inert="loading || undefined"><slot /></div><Transition name="moe-float"><div v-if="loading" class="moe-loading-overlay"><Spinner :label="label" /></div></Transition></div></template>
