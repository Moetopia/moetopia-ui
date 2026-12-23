<script setup lang="ts">
import { MoeEditableRoot as Root, MoeEditableArea as Area, MoeEditablePreview as Preview, MoeEditableInput as Input, MoeEditableEditTrigger as Edit, MoeEditableSubmitTrigger as Submit, MoeEditableCancelTrigger as Cancel } from '../primitives'
withDefaults(defineProps<{ label: string; disabled?: boolean; editLabel?: string; saveLabel?: string; cancelLabel?: string }>(), { editLabel: '编辑', saveLabel: '保存', cancelLabel: '取消' })
const value = defineModel<string>({ default: '' })
</script>
<template><div class="moe-field"><span class="moe-label">{{ label }}</span><Root v-model="value" :disabled="disabled" v-slot="{ isEditing }"><Area><Preview :aria-label="label" /><Input :aria-label="label" /></Area><div class="moe-actions"><template v-if="isEditing"><Submit :aria-label="saveLabel">{{ saveLabel }}</Submit><Cancel :aria-label="cancelLabel">{{ cancelLabel }}</Cancel></template><Edit v-else :aria-label="editLabel">{{ editLabel }}</Edit></div></Root></div></template>
