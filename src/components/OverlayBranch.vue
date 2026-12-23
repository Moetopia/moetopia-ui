<script setup lang="ts">
import { onUnmounted, watch } from 'vue'
import { Primitive, useForwardExpose } from 'reka-ui'
import type { PrimitiveProps } from 'reka-ui'
import { registerMoeOverlayBranch } from '../overlay-branches'
withDefaults(defineProps<PrimitiveProps>(), { as: 'div' })
const { forwardRef, currentElement } = useForwardExpose()
let cleanup: (() => void) | undefined
watch(currentElement, element => { cleanup?.(); cleanup = element ? registerMoeOverlayBranch(element) : undefined }, { flush: 'post' })
onUnmounted(() => cleanup?.())
</script>
<template><Primitive :ref="forwardRef" :as="as" :as-child="asChild"><slot /></Primitive></template>
