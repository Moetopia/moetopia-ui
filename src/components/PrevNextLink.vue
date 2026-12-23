<script setup lang="ts">
withDefaults(defineProps<{ href: string; label: string; direction?: 'previous' | 'next'; description?: string }>(), { direction: 'next' })
</script>
<template><a :href="href" class="moe-prev-next-link moe-focus" :data-direction="direction"><span aria-hidden="true">{{ direction === 'previous' ? '←' : '→' }}</span><span><small v-if="description" class="moe-description">{{ description }}</small><span>{{ label }}</span></span></a></template>
