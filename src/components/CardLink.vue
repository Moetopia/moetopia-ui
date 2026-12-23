<script setup lang="ts">
defineProps<{ href: string; label?: string }>()
</script>
<template><a :href="href" :aria-label="label" class="moe-card moe-card-link moe-focus"><slot /></a></template>
