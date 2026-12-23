<template>
  <CatalogManager />
</template>
<script setup>
import CatalogManager from '@/components/panel/products/CatalogManager.vue'
definePageMeta({ layout: 'panel' })
useHead({ title: 'برند و تگ | پنل مدیریت' })
const route = useRoute()
const { hasAccessToRoute } = useUserPanelTabs()
if ((!route.query.tab || route.query.tab === 'category') && hasAccessToRoute('/panel/categories')) await navigateTo('/panel/categories?scope=PRODUCT')
</script>
