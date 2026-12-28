<template>
  <ul class="space-y-1.5">
    <li v-for="category in categories" :key="category.id" :class="depth === 0 ? 'overflow-hidden rounded-xl border border-teal-100/80 bg-white dark:border-teal-900/70 dark:bg-[#122d30]' : ''">
      <div
        class="flex items-center gap-1 rounded-lg transition-colors"
        :class="expanded.has(category.id) ? 'bg-[#d4f1ed] text-[#075e5a] dark:bg-[#214b4b] dark:text-teal-100' : 'hover:bg-teal-50 dark:hover:bg-teal-950'"
      >
        <NuxtLink
          :to="{ path: basePath, query: { categoryId: String(category.id) } }"
          class="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-3 py-3 text-sm focus-visible:outline-2 focus-visible:outline-teal-500"
          :class="depth === 0 || category.children?.length ? 'font-bold text-slate-800 dark:text-slate-100' : 'text-slate-600 dark:text-slate-300'"
          @click="emit('navigate')"
        >
          <span class="grid shrink-0 place-items-center rounded-lg text-teal-700 dark:text-teal-300" :class="depth === 0 ? 'size-9 bg-teal-50 dark:bg-[#183f40]' : 'size-6'">
            <CategoryMenuIcon :name="category.name" :class="depth === 0 ? 'size-6' : 'size-4'" />
          </span>
          <span class="min-w-0 wrap-anywhere">{{ category.name }}</span>
        </NuxtLink>
        <button
          v-if="category.children?.length"
          type="button"
          class="me-1 flex size-11 shrink-0 items-center justify-center rounded-lg text-teal-700 transition-colors hover:bg-teal-100 focus-visible:outline-2 focus-visible:outline-teal-500 dark:text-teal-300 dark:hover:bg-teal-900"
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
        class="mb-2 me-2 ms-4 mt-1 border-s border-teal-100 ps-2 dark:border-teal-800"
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
