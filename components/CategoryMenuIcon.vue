<template>
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path :d="categoryIcon(name)" />
  </svg>
</template>

<script setup>
import { categoryIcon } from '@/utils/categoryIcons'

defineProps({
  name: { type: String, default: '' },
})
</script>
