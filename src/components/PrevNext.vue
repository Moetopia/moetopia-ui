<script setup lang="ts">
import PrevNextLink from './PrevNextLink.vue'
withDefaults(defineProps<{ label?: string; previous?: { href: string; label: string }; next?: { href: string; label: string } }>(), { label: '前后篇导航' })
</script>
<template><nav class="moe-prev-next" :aria-label="label"><PrevNextLink v-if="previous" v-bind="previous" direction="previous" /><PrevNextLink v-if="next" v-bind="next" direction="next" /></nav></template>
