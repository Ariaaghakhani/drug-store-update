<template>
  <JalaliDatePicker
    :model-value="modelValue"
    :label="label"
    :clearable="clearable"
    :with-time="withTime"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>

<script setup>
import JalaliDatePicker from '@/components/JalaliDatePicker.vue'

defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
  clearable: { type: Boolean, default: false },
  withTime: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])
</script>
