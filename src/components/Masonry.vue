<script setup lang="ts" generic="T">
withDefaults(defineProps<{ label: string; items: T[]; columns?: number }>(), { columns: 3 })
</script>
<template><div class="moe-masonry" role="list" :aria-label="label" :style="{ '--moe-columns': Number.isFinite(columns) ? Math.max(1, Math.min(6, Math.floor(columns))) : 3 }"><div v-for="(item, index) in items" :key="index" role="listitem"><slot :item="item" :index="index" /></div></div></template>
