<template>
  <div class="space-y-2">
    <UButton
      type="button"
      color="neutral"
      variant="outline"
      icon="i-heroicons-squares-2x2"
      class="w-full justify-between"
      :aria-label="single ? 'انتخاب دسته والد' : `انتخاب دسته‌بندی‌ها؛ ${selectedItems.length} دسته انتخاب شده`"
      @click="open = true"
    >
      {{ single ? (selectedItems.length ? 'تغییر دسته والد' : 'انتخاب دسته والد') : (selectedItems.length ? `${selectedItems.length} دسته انتخاب شده` : 'انتخاب دسته‌بندی‌ها') }}
    </UButton>

    <div v-if="selectedItems.length" class="flex flex-wrap gap-1.5" :aria-label="single ? 'دسته والد انتخاب‌شده' : 'دسته‌بندی‌های انتخاب‌شده'">
      <span
        v-for="item in selectedItems"
        :key="item.value"
        class="inline-flex max-w-full items-center gap-1 rounded-md bg-brand-50 px-2 py-1 text-xs text-brand-700 dark:bg-brand-900/20 dark:text-brand-300"
      >
        <span class="truncate" :title="item.label">{{ item.label }}</span>
        <button type="button" class="shrink-0 rounded p-0.5 hover:bg-brand-100 dark:hover:bg-brand-900/40" :aria-label="`حذف دسته ${item.label}`" @click="remove(item.value)">
          <UIcon name="i-heroicons-x-mark" class="size-3" />
        </button>
      </span>
    </div>

    <UModal v-model:open="open" :ui="{ content: 'sm:max-w-2xl p-0 gap-0 overflow-hidden' }">
      <template #content>
        <div dir="rtl" class="flex max-h-[80vh] flex-col">
          <div class="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-800">
            <div>
              <h2 class="text-sm font-bold text-gray-900 dark:text-white">{{ single ? 'انتخاب دسته والد' : 'انتخاب دسته‌بندی‌ها' }}</h2>
              <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">{{ single ? 'شاخه‌ها را باز کنید و یک دسته والد انتخاب کنید.' : 'شاخه‌ها را باز کنید و دسته‌های موردنظر را انتخاب کنید.' }}</p>
            </div>
            <UButton type="button" icon="i-heroicons-x-mark" color="neutral" variant="ghost" square aria-label="بستن" @click="open = false" />
          </div>

          <div class="border-b border-gray-100 px-5 py-3 dark:border-gray-800">
            <UInput v-model="search" icon="i-heroicons-magnifying-glass" placeholder="جستجوی نام یا مسیر دسته..." class="w-full" aria-label="جستجوی دسته‌بندی" />
          </div>

          <div class="min-h-0 flex-1 overflow-y-auto px-3 py-2" role="tree" aria-label="درخت دسته‌بندی‌ها">
            <button v-if="single" type="button" class="mb-1 flex w-full items-center gap-2 rounded-md px-3 py-2 text-start text-sm hover:bg-gray-50 dark:hover:bg-gray-800" :aria-pressed="!modelValue.length" @click="emit('update:modelValue', [])"><UIcon :name="modelValue.length ? 'i-heroicons-folder' : 'i-heroicons-check-circle'" class="size-4" />بدون والد (دسته اصلی)</button>
            <div v-if="!visibleNodes.length" class="px-3 py-8 text-center text-sm text-gray-500">دسته‌ای پیدا نشد</div>
            <div
              v-for="node in visibleNodes"
              :key="node.value"
              class="flex min-h-9 items-center gap-1 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800/70"
              :style="{ paddingInlineStart: `${node.depth * 20 + 4}px` }"
              role="treeitem"
              :aria-level="node.depth + 1"
              :aria-expanded="node.children.length ? (search.trim() ? true : expanded.has(node.value)) : undefined"
              :aria-selected="modelValue.includes(node.value)"
            >
              <button
                v-if="node.children.length"
                type="button"
                class="flex size-7 shrink-0 items-center justify-center rounded text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                :aria-label="`${expanded.has(node.value) ? 'بستن' : 'باز کردن'} شاخه ${node.name}`"
                @click="toggleExpanded(node.value)"
              >
                <UIcon :name="search.trim() || expanded.has(node.value) ? 'i-heroicons-chevron-down' : 'i-heroicons-chevron-left'" class="size-4" />
              </button>
              <span v-else class="size-7 shrink-0" />
              <label class="flex min-w-0 flex-1 cursor-pointer items-center gap-2 py-1 text-sm text-gray-800 dark:text-gray-200" :title="node.label">
                <input :type="single ? 'radio' : 'checkbox'" class="size-4 shrink-0 accent-brand-500" :checked="modelValue.includes(node.value)" @change="toggleSelected(node.value)">
                <span class="truncate">{{ node.name }}</span>
              </label>
            </div>
          </div>

          <div class="flex items-center justify-between border-t border-gray-100 px-5 py-3 dark:border-gray-800">
            <span class="text-xs text-gray-500">{{ single ? (selectedItems[0]?.label || 'دسته اصلی') : `${selectedItems.length} دسته انتخاب شده` }}</span>
            <UButton type="button" color="primary" @click="open = false">تأیید</UButton>
          </div>
        </div>
      </template>
    </UModal>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  items: { type: Array, default: () => [] },
  single: { type: Boolean, default: false },
})
const emit = defineEmits(['update:modelValue'])

const open = ref(false)
const search = ref('')
const expanded = ref(new Set())
const nodes = computed(() => {
  const map = new Map(props.items.map((item) => [String(item.value), {
    ...item,
    value: String(item.value),
    name: item.name || item.label?.split(' / ').at(-1) || item.label,
    children: [],
  }]))
  const roots = []
  for (const node of map.values()) {
    const parent = map.get(String(node.parentId))
    if (parent && parent !== node) parent.children.push(node)
    else roots.push(node)
  }
  const sort = (list) => {
    list.sort((a, b) => a.name.localeCompare(b.name, 'fa'))
    for (const item of list) sort(item.children)
  }
  sort(roots)
  return { roots, map }
})
const selectedItems = computed(() => props.modelValue.map((id) => nodes.value.map.get(String(id))).filter(Boolean))
const visibleNodes = computed(() => {
  const query = search.value.trim().toLocaleLowerCase('fa')
  const output = []
  const matches = (node) => !query || (node.label || node.name).toLocaleLowerCase('fa').includes(query) || node.children.some(matches)
  const walk = (list, depth) => {
    for (const node of list) {
      if (!matches(node)) continue
      output.push({ ...node, depth })
      if (query || expanded.value.has(node.value)) walk(node.children, depth + 1)
    }
  }
  walk(nodes.value.roots, 0)
  return output
})

const toggleExpanded = (id) => {
  const next = new Set(expanded.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  expanded.value = next
}
const toggleSelected = (id) => {
  if (props.single) {
    emit('update:modelValue', [id])
    return
  }
  const next = new Set(props.modelValue.map(String))
  if (next.has(id)) next.delete(id)
  else next.add(id)
  emit('update:modelValue', [...next])
}
const remove = (id) => emit('update:modelValue', props.modelValue.filter((value) => String(value) !== id))

watch(open, (isOpen) => {
  if (!isOpen) search.value = ''
  else {
    const next = new Set(expanded.value)
    for (const selected of selectedItems.value) {
      let parentId = selected.parentId
      while (parentId != null) {
        const parent = nodes.value.map.get(String(parentId))
        if (!parent) break
        next.add(parent.value)
        parentId = parent.parentId
      }
    }
    expanded.value = next
  }
})
</script>
