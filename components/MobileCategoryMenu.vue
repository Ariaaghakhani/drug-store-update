<template>
  <ul class="space-y-1.5">
    <li v-for="category in categories" :key="category.id" :class="depth === 0 ? 'overflow-hidden rounded-xl border border-brand-100/80 bg-white dark:border-brand-900/70 dark:bg-gray-800' : ''">
      <div
        class="flex items-center gap-1 rounded-lg transition-colors"
        :class="expanded.has(category.id) ? 'bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-100' : 'hover:bg-brand-50 dark:hover:bg-brand-900/40'"
      >
        <NuxtLink
          :to="{ path: basePath, query: { categoryId: String(category.id) } }"
          class="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-3 py-3 text-sm focus-visible:outline-2 focus-visible:outline-brand-500"
          :class="depth === 0 || category.children?.length ? 'font-bold text-gray-800 dark:text-gray-100' : 'text-gray-600 dark:text-gray-300'"
          @click="emit('navigate')"
        >
          <span class="grid shrink-0 place-items-center rounded-lg text-brand-700 dark:text-brand-300" :class="depth === 0 ? 'size-9 bg-brand-50 dark:bg-gray-900' : 'size-6'">
            <CategoryMenuIcon :name="category.name" :class="depth === 0 ? 'size-6' : 'size-4'" />
          </span>
          <span class="min-w-0 wrap-anywhere">{{ category.name }}</span>
        </NuxtLink>
        <button
          v-if="category.children?.length"
          type="button"
          class="me-1 flex size-11 shrink-0 items-center justify-center rounded-lg text-brand-700 transition-colors hover:bg-brand-100 focus-visible:outline-2 focus-visible:outline-brand-500 dark:text-brand-300 dark:hover:bg-brand-900"
          :aria-label="`${expanded.has(category.id) ? 'بستن' : 'باز کردن'} زیرشاخه‌های ${category.name}`"
          :aria-expanded="expanded.has(category.id)"
          @click="toggle(category.id)"
        >
          <UIcon :name="expanded.has(category.id) ? 'i-heroicons-chevron-up' : 'i-heroicons-chevron-down'" class="size-4" />
        </button>
      </div>
      <MobileCategoryMenu
        v-if="category.children?.length && expanded.has(category.id)"
        :categories="category.children" :base-path="basePath"
        :depth="depth + 1"
        class="mb-2 me-2 ms-4 mt-1 border-s border-brand-100 ps-2 dark:border-brand-800"
        @navigate="emit('navigate')"
      />
    </li>
  </ul>
</template>

<script setup>
defineProps({
  categories: { type: Array, default: () => [] },
  basePath: { type: String, default: '/medications' },
  depth: { type: Number, default: 0 },
})
const emit = defineEmits(['navigate'])
const expanded = ref(new Set())

function toggle(id) {
  const next = new Set(expanded.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  expanded.value = next
}
</script>
