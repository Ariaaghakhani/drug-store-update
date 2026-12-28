<template>
  <UDropdownMenu
    v-model:open="open"
    :items="items"
    :content="{ side: 'bottom', align: 'start', sideOffset: 12, collisionPadding: 10 }"
    :ui="menuUi"
  >
    <button
      type="button"
      class="flex h-11 shrink-0 items-center gap-1 rounded-full px-2 text-xs font-bold text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-teal-500 data-[state=open]:bg-[#008e88] data-[state=open]:text-white lg:gap-2 lg:px-4 lg:text-sm dark:text-teal-100 dark:hover:bg-teal-950"
    >
      {{ title }}
      <UIcon name="i-heroicons-chevron-down" class="size-4 shrink-0 transition-transform" :class="{ 'rotate-180': open }" aria-hidden="true" />
    </button>

    <template #item-leading="{ item }">
      <CategoryMenuIcon v-if="item.categoryName" :name="item.categoryName" class="size-6 shrink-0 text-teal-700 dark:text-teal-300" />
      <UIcon v-else name="i-heroicons-squares-2x2" class="size-5 shrink-0 text-teal-700 dark:text-teal-300" />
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
  content: 'z-[65] w-60 max-w-[calc(100vw-1.25rem)] max-h-[min(68dvh,var(--reka-dropdown-menu-content-available-height,68dvh))] overflow-hidden rounded-xl border border-teal-100 bg-white font-storefront shadow-xl ring-0 dark:border-teal-900/70 dark:bg-[#102629]',
  viewport: 'storefront-cascade-scroll min-h-0 overflow-y-auto p-1',
  group: 'space-y-0.5 p-0 [direction:rtl]',
  item: 'min-h-11 gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 before:rounded-lg data-highlighted:before:bg-[#e1f4f1] data-[state=open]:before:bg-[#ccefeb] data-[state=open]:text-teal-800 dark:text-teal-50 dark:data-highlighted:before:bg-[#19383b] dark:data-[state=open]:before:bg-[#214b4b] dark:data-[state=open]:text-teal-100',
  itemLabel: 'min-w-0 flex-1 truncate text-start',
  itemTrailingIcon: 'size-4 text-teal-700 dark:text-teal-300',
  separator: 'mx-2 my-1 bg-teal-100 dark:bg-teal-900',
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
  scrollbar-color: #75c4bf transparent;
}

:global(.storefront-cascade-scroll::-webkit-scrollbar) {
  width: 7px;
}

:global(.storefront-cascade-scroll::-webkit-scrollbar-thumb) {
  background: #75c4bf;
  border-radius: 999px;
}
</style>
