<template>
  <UDropdownMenu
    v-model:open="open"
    :items="items"
    :content="{ side: 'bottom', align: 'start', sideOffset: 12, collisionPadding: 10 }"
    :ui="menuUi"
  >
    <button
      type="button"
      class="flex h-11 shrink-0 items-center gap-1 rounded-lg px-1 text-sm font-semibold text-gray-600 transition-colors hover:text-teal-500 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-500 data-[state=open]:text-teal-500 lg:text-base dark:text-gray-300 dark:hover:text-teal-400 dark:data-[state=open]:text-teal-400"
    >
      {{ title }}
      <UIcon name="mdi:menu-down" class="size-4 shrink-0 transition-transform" :class="{ 'rotate-180': open }" aria-hidden="true" />
    </button>

    <template #item-leading="{ item }">
      <CategoryMenuIcon v-if="item.categoryName" :name="item.categoryName" class="size-6 shrink-0 text-brand-700 dark:text-brand-300" />
      <UIcon v-else name="i-heroicons-squares-2x2" class="size-5 shrink-0 text-brand-700 dark:text-brand-300" />
    </template>
  </UDropdownMenu>
</template>

<script setup>
const props = defineProps({
  categories: { type: Array, default: () => [] },
  title: { type: String, default: 'محصولات' },
  basePath: { type: String, default: '/medications' },
  allLabel: { type: String, default: 'همه محصولات' },
})

const open = ref(false)
const route = useRoute()
const menuUi = {
  content: 'z-[65] w-60 max-w-[calc(100vw-1.25rem)] max-h-[min(68dvh,var(--reka-dropdown-menu-content-available-height,68dvh))] overflow-hidden rounded-xl border border-brand-100 bg-white font-dana shadow-xl ring-0 dark:border-brand-900/70 dark:bg-gray-900',
  viewport: 'storefront-cascade-scroll min-h-0 overflow-y-auto p-1',
  group: 'space-y-0.5 p-0 [direction:rtl]',
  item: 'min-h-11 gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-gray-800 before:rounded-lg data-highlighted:before:bg-brand-50 data-[state=open]:before:bg-brand-100 data-[state=open]:text-brand-800 dark:text-brand-50 dark:data-highlighted:before:bg-gray-800 dark:data-[state=open]:before:bg-brand-900 dark:data-[state=open]:text-brand-100',
  itemLabel: 'min-w-0 flex-1 truncate text-start',
  itemTrailingIcon: 'size-4 text-brand-700 dark:text-brand-300',
  separator: 'mx-2 my-1 bg-brand-100 dark:bg-brand-900',
}

function categoryItem(category) {
  const to = { path: props.basePath, query: { categoryId: String(category.id) } }
  const item = { label: category.name, categoryName: category.name }
  if (!category.children?.length) return { ...item, to }

  // Reka places nested menus to the left in RTL, with viewport collision handling.
  return {
    ...item,
    content: { sideOffset: 4, alignOffset: -4, collisionPadding: 10 },
    children: [
      { label: `همه ${category.name}`, to },
      { type: 'separator' },
      ...category.children.map(categoryItem),
    ],
  }
}

const items = computed(() => [
  { label: props.allLabel, to: props.basePath },
  ...(props.categories.length ? [{ type: 'separator' }, ...props.categories.map(categoryItem)] : []),
])

watch(() => route.fullPath, () => { open.value = false })
</script>

<style scoped>
:global(.storefront-cascade-scroll) {
  direction: ltr;
  scrollbar-width: thin;
  scrollbar-color: var(--color-brand-300) transparent;
}

:global(.storefront-cascade-scroll::-webkit-scrollbar) {
  width: 7px;
}

:global(.storefront-cascade-scroll::-webkit-scrollbar-thumb) {
  background: var(--color-brand-300);
  border-radius: 999px;
}
</style>
