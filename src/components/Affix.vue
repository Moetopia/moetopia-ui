<script setup lang="ts">
withDefaults(defineProps<{ offset?: number; position?: 'top' | 'bottom' }>(), { offset: 16, position: 'top' })
</script>
<template><div class="moe-affix" :style="{ [position]: (Number.isFinite(offset) ? offset : 16) + 'px' }"><slot /></div></template>
