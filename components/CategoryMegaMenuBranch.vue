<template>
  <ul v-if="categories.length" class="space-y-1">
    <li v-for="category in categories" :key="category.id" class="min-w-0">
      <NuxtLink
        :to="{ path: basePath, query: { categoryId: String(category.id) } }"
        class="flex min-w-0 items-center gap-2 rounded-lg px-2.5 py-2 text-sm leading-6 text-slate-600 transition-colors hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-teal-500 dark:text-slate-300 dark:hover:bg-teal-950 dark:hover:text-teal-200"
        :class="category.children?.length ? 'font-semibold text-slate-800 dark:text-slate-100' : ''"
        @click="emit('navigate')"
      >
        <CategoryMenuIcon :name="category.name" class="size-4 shrink-0 text-teal-600/80 dark:text-teal-400" />
        <span class="min-w-0 wrap-anywhere">{{ category.name }}</span>
      </NuxtLink>
      <CategoryMegaMenuBranch
        v-if="category.children?.length"
        :categories="category.children" :base-path="basePath"
        class="me-1 ms-3 border-s border-teal-100 ps-1.5 dark:border-teal-900"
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
