<template>
  <main class="mx-auto max-w-6xl space-y-5 px-4 py-8 sm:px-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h1 class="text-2xl font-black text-gray-900 dark:text-white">{{ selected?.name || menuTitle }}</h1>
      <UButton v-if="selected" :to="{ path: route.path, query: selected.parentId ? { categoryId: String(selected.parentId) } : {} }" variant="outline" icon="i-heroicons-arrow-right">بازگشت</UButton>
    </div>
    <p v-if="selected?.fullPath" class="text-sm text-gray-500">{{ selected.fullPath }}</p>
    <div v-if="pending" class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><USkeleton v-for="i in 6" :key="i" class="h-28 rounded-xl" /></div>
    <div v-else-if="error" class="rounded-xl border p-6 text-center"><p>دریافت دسته‌بندی‌ها ناموفق بود.</p><UButton class="mt-3" variant="soft" @click="refresh()">تلاش دوباره</UButton></div>
    <div v-else-if="visible.length" class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <NuxtLink v-for="category in visible" :key="category.id" :to="{ path: route.path, query: { categoryId: String(category.id) } }" class="flex items-center gap-3 rounded-xl border border-brand-100 bg-white p-4 hover:bg-brand-50 dark:border-brand-900 dark:bg-gray-800 dark:hover:bg-brand-900/40">
        <span class="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900 dark:text-brand-200">
          <img v-if="category.imageUrl" :src="category.imageUrl" alt="" class="size-full object-contain" />
          <CategoryMenuIcon v-else :name="category.name" class="size-8" />
        </span>
        <span class="flex-1 font-bold">{{ category.name }}</span><UIcon name="i-heroicons-chevron-left" class="size-4" />
      </NuxtLink>
    </div>
    <p v-else class="rounded-xl border p-6 text-center text-gray-500">{{ selected ? 'این دسته زیرشاخه‌ای ندارد.' : 'دسته‌بندی‌ای برای نمایش وجود ندارد.' }}</p>
  </main>
</template>
<script setup>
import { readHeaderMenu, menuItemScope } from '@/utils/headerMenu'
const route = useRoute()
const app = useNuxtApp()
const { profile } = useStoreProfile()
const scope = computed(() => String(route.params.scope))
const { data, status, error, refresh } = await useAsyncData(() => `category-scope-${scope.value}`, async () => {
  const response = await app.$api.storefront.getCategoryTree({ params: { scope: scope.value } })
  return response.data.data ?? []
}, { server: false, default: () => [] })
const pending = computed(() => status.value === 'pending' || status.value === 'idle')
const tree = computed(() => data.value ?? [])
const menuTitle = computed(() => readHeaderMenu(profile.value?.headerMenu).find((item) => menuItemScope(item) === scope.value)?.title || 'دسته‌بندی‌ها')
const selected = computed(() => {
  const find = (nodes) => {
    for (const node of nodes) {
      if (String(node.id) === String(route.query.categoryId)) return node
      const child = find(node.children ?? [])
      if (child) return child
    }
    return null
  }
  return find(tree.value)
})
const visible = computed(() => selected.value?.children ?? tree.value)
useHead({ title: computed(() => selected.value?.name || menuTitle.value) })
</script>
