<script setup lang="ts">
import { ref, useId } from 'vue'
import Button from './Button.vue'
import Icon from './Icon.vue'
const props = withDefaults(defineProps<{ label: string; accept?: string; maxSize?: number; maxFiles?: number; disabled?: boolean; multiple?: boolean; description?: string; error?: string }>(), { multiple: true, maxFiles: 20, maxSize: 20 * 1024 * 1024 })
const value = defineModel<File[]>({ default: () => [] })
const emit = defineEmits<{ reject: [file: File, reason: 'type' | 'size' | 'count'] }>()
const input = ref<HTMLInputElement>()
const dragging = ref(false)
const id = useId()
function allowed(file: File) { return !props.accept || props.accept.split(',').some(rule => { const type = rule.trim().toLowerCase(); return type.startsWith('.') ? file.name.toLowerCase().endsWith(type) : type.endsWith('/*') ? file.type.startsWith(type.slice(0, -1)) : file.type === type }) }
function add(files: File[]) {
  if (props.disabled) return
  const next = props.multiple ? [...value.value] : []
  for (const file of files) {
    if (!allowed(file)) { emit('reject', file, 'type'); continue }
    if (file.size > props.maxSize) { emit('reject', file, 'size'); continue }
    if (next.length >= (props.multiple ? Math.max(0, props.maxFiles) : 1)) { emit('reject', file, 'count'); continue }
    if (!next.some(existing => existing.name === file.name && existing.size === file.size && existing.lastModified === file.lastModified)) next.push(file)
  }
  value.value = next
}
function change(event: Event) { const control = event.target as HTMLInputElement; add(Array.from(control.files ?? [])); control.value = '' }
function drop(event: DragEvent) { dragging.value = false; add(Array.from(event.dataTransfer?.files ?? [])) }
</script>
<template><div class="moe-field"><label :for="id" class="moe-label">{{ label }}</label><div class="moe-upload" :data-dragging="dragging" :data-disabled="disabled" @dragover.prevent="!disabled && (dragging = true)" @dragleave="dragging = false" @drop.prevent="drop"><input :id="id" ref="input" type="file" class="sr-only" tabindex="-1" :accept="accept" :multiple="multiple" :disabled="disabled" :aria-invalid="!!error" :aria-describedby="description || error ? `${id}-help` : undefined" @change="change" /><Icon name="upload" class="size-5 text-muted" /><p>拖入文件，或选择本地文件</p><Button variant="bordered" :disabled="disabled" @click="input?.click()">选择文件</Button></div><p v-if="description || error" :id="`${id}-help`" class="moe-description" :class="{ 'moe-error': error }" :role="error ? 'alert' : undefined">{{ error || description }}</p><ul v-if="value.length" class="moe-upload-files"><li v-for="(file, i) in value" :key="file.name + i"><span>{{ file.name }}</span><Button size="sm" variant="light" :disabled="disabled" :aria-label="`移除 ${file.name}`" @click="value = value.filter((_, index) => index !== i)">移除</Button></li></ul></div></template>
