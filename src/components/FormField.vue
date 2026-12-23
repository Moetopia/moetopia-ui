<script setup lang="ts">
import type { FieldRootProps } from 'reka-ui'
import { MoeFieldRoot as Root, MoeFieldLabel as Label, MoeFieldControl as Control, MoeFieldDescription as Description, MoeFieldError as Error } from '../primitives'
defineOptions({ inheritAttrs: false })
defineProps<{ label: string; name: string; description?: string; required?: boolean; disabled?: boolean; validate?: FieldRootProps['validate']; validationMode?: FieldRootProps['validationMode'] }>()
</script>
<template><Root v-bind="$attrs" :name="name" :required="required" :disabled="disabled" :validate="validate" :validation-mode="validationMode"><Label>{{ label }}</Label><Control as-child><slot /></Control><Description v-if="description">{{ description }}</Description><Error /></Root></template>
