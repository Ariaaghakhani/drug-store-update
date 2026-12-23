<template>
  <CatalogManager categories-only />
</template>
<script setup>
import CatalogManager from '@/components/panel/products/CatalogManager.vue'
definePageMeta({ layout: 'panel' })
useHead({ title: 'مدیریت دسته‌بندی‌ها | پنل مدیریت' })
</script>
