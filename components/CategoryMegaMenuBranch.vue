<template>
  <ul v-if="categories.length" class="space-y-1">
    <li v-for="category in categories" :key="category.id" class="min-w-0">
      <NuxtLink
        :to="{ path: basePath, query: { categoryId: String(category.id) } }"
        class="flex min-w-0 items-center gap-2 rounded-lg px-2.5 py-2 text-sm leading-6 text-gray-600 transition-colors hover:bg-brand-50 hover:text-brand-800 focus-visible:outline-2 focus-visible:outline-brand-500 dark:text-gray-300 dark:hover:bg-brand-900/40 dark:hover:text-brand-200"
        :class="category.children?.length ? 'font-semibold text-gray-800 dark:text-gray-100' : ''"
        @click="emit('navigate')"
      >
        <CategoryMenuIcon :name="category.name" class="size-4 shrink-0 text-brand-600/80 dark:text-brand-400" />
        <span class="min-w-0 wrap-anywhere">{{ category.name }}</span>
      </NuxtLink>
      <CategoryMegaMenuBranch
        v-if="category.children?.length"
        :categories="category.children" :base-path="basePath"
        class="me-1 ms-3 border-s border-brand-100 ps-1.5 dark:border-brand-900"
        @navigate="emit('navigate')"
      />
    </li>
  </ul>
</template>

<script setup>
defineProps({
  categories: { type: Array, default: () => [] },
  basePath: { type: String, default: '/medications' },
})
const emit = defineEmits(['navigate'])
</script>
