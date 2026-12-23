<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps<{ text: string; query: string }>()
const pieces = computed(() => {
  if (!props.query) return [{ text: props.text, matched: false }]
  const result: { text: string; matched: boolean }[] = []
  let start = 0
  let index = props.text.toLocaleLowerCase().indexOf(props.query.toLocaleLowerCase())
  while (index >= 0) { if (index > start) result.push({ text: props.text.slice(start, index), matched: false }); result.push({ text: props.text.slice(index, index + props.query.length), matched: true }); start = index + props.query.length; index = props.text.toLocaleLowerCase().indexOf(props.query.toLocaleLowerCase(), start) }
  if (start < props.text.length) result.push({ text: props.text.slice(start), matched: false })
  return result
})
</script>
<template><span><template v-for="(piece, i) in pieces" :key="i"><mark v-if="piece.matched" class="moe-mark">{{ piece.text }}</mark><template v-else>{{ piece.text }}</template></template></span></template>
