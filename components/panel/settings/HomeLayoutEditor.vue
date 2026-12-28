<template>
  <div class="space-y-4">
    <fieldset>
      <legend class="mb-2 text-sm font-semibold">بخش‌های صفحه از بالا به پایین</legend>
      <ol class="space-y-2">
        <li v-for="(key, index) in layout.sectionOrder" :key="key" class="space-y-2 rounded-xl border border-gray-200 p-3 dark:border-gray-700">
          <div class="flex items-center justify-between gap-2">
            <UCheckbox
              :model-value="!layout.hiddenSections.includes(key)"
              :label="HOME_SECTION_LABELS[key]"
              :disabled="disabled"
              @update:model-value="toggleSection(key, $event)"
            />
            <div class="flex gap-1">
              <UButton size="xs" variant="ghost" icon="i-heroicons-arrow-up" :aria-label="'انتقال به بالا: ' + HOME_SECTION_LABELS[key]" :disabled="disabled || index === 0" @click="move('sectionOrder', layout.sectionOrder, index, -1)" />
              <UButton size="xs" variant="ghost" icon="i-heroicons-arrow-down" :aria-label="'انتقال به پایین: ' + HOME_SECTION_LABELS[key]" :disabled="disabled || index === layout.sectionOrder.length - 1" @click="move('sectionOrder', layout.sectionOrder, index, 1)" />
            </div>
          </div>
          <div v-if="HOME_PRODUCT_SECTION_KEYS.includes(key)" class="space-y-2 pr-6">
            <UFormField label="نوع نمایش">
              <USelect :model-value="layout.displayModes[key]" :items="displayModeItems" :disabled="disabled" :aria-label="'نوع نمایش ' + HOME_SECTION_LABELS[key]" class="w-full" @update:model-value="setDisplayMode(key, $event)" />
            </UFormField>
            <UFormField label="تعداد ردیف‌های نمایشی">
              <UInput type="number" min="1" step="1" inputmode="numeric" :model-value="layout.visibleRows[key]" :disabled="disabled" :aria-label="'تعداد ردیف‌های نمایشی ' + HOME_SECTION_LABELS[key]" class="w-full" @update:model-value="setVisibleRows(key, $event)" />
            </UFormField>
            <UCheckbox v-if="layout.displayModes[key] === HOME_DISPLAY_MODES.SHOWCASE" :model-value="layout.largeFirstCards[key]" label="کارت اول بزرگ‌تر باشد" :disabled="disabled" @update:model-value="setLargeFirstCard(key, $event)" />
          </div>
        </li>
      </ol>
    </fieldset>

    <fieldset>
      <legend class="mb-2 text-sm font-semibold">دسته‌های نوار صفحهٔ اصلی از راست به چپ</legend>
      <p v-if="status === 'failed' || status === 'unavailable'" class="text-sm">
        فهرست دسته‌ها در دسترس نیست.
        <UButton size="xs" variant="ghost" @click="load(true)">تلاش دوباره</UButton>
      </p>
      <p v-else-if="status !== 'ready'" class="text-sm">در حال دریافت دسته‌ها…</p>
      <template v-else>
        <UButton v-if="layout.categoryIds !== null" size="xs" variant="soft" :disabled="disabled" @click="update({ categoryIds: null })">
          نمایش همه با ترتیب پیش‌فرض
        </UButton>
        <ol class="mt-2 space-y-2">
          <li v-for="(category, index) in displayedCategories" :key="category.id" class="flex items-center justify-between gap-2">
            <UCheckbox
              :model-value="selectedIds.includes(String(category.id))"
              :label="category.name"
              :disabled="disabled"
              @update:model-value="toggleCategory(String(category.id), $event)"
            />
            <div v-if="index < selectedIds.length" class="flex gap-1">
              <UButton size="xs" variant="ghost" icon="i-heroicons-arrow-up" :aria-label="'انتقال به ابتدا: ' + category.name" :disabled="disabled || index === 0" @click="move('categoryIds', selectedIds, index, -1)" />
              <UButton size="xs" variant="ghost" icon="i-heroicons-arrow-down" :aria-label="'انتقال به انتها: ' + category.name" :disabled="disabled || index === selectedIds.length - 1" @click="move('categoryIds', selectedIds, index, 1)" />
            </div>
          </li>
        </ol>
      </template>
    </fieldset>
  </div>
</template>

<script setup>
import { HOME_DISPLAY_MODES, HOME_PRODUCT_SECTION_KEYS, HOME_SECTION_LABELS, readHomeLayout } from '@/utils/homeLayout'

const props = defineProps({ modelValue: String, disabled: Boolean })
const emit = defineEmits(['update:modelValue'])
const { tree, status, load } = useStoreCategories()
const layout = computed(() => readHomeLayout(props.modelValue))
const categories = computed(() => new Map(tree.value.map((category) => [String(category.id), category])))
const selectedIds = computed(() => layout.value.categoryIds?.filter((id) => categories.value.has(id)) ?? [...categories.value.keys()])
const displayedCategories = computed(() =>
  [...new Set([...selectedIds.value, ...categories.value.keys()])].map((id) => categories.value.get(id))
)

const update = (changes) => emit('update:modelValue', JSON.stringify({ ...layout.value, ...changes }))
const displayModeItems = [
  { label: 'کارت افقی فشرده', value: HOME_DISPLAY_MODES.COMPACT },
  { label: 'کارت تصویری', value: HOME_DISPLAY_MODES.SHOWCASE },
]
const setDisplayMode = (key, mode) => update({ displayModes: { ...layout.value.displayModes, [key]: mode } })
const setVisibleRows = (key, rows) => {
  const count = Number(rows)
  if (!Number.isSafeInteger(count) || count < 1) return
  update({ visibleRows: { ...layout.value.visibleRows, [key]: count } })
}
const setLargeFirstCard = (key, large) => update({ largeFirstCards: { ...layout.value.largeFirstCards, [key]: large } })
const toggleSection = (key, visible) => update({
  hiddenSections: visible ? layout.value.hiddenSections.filter((id) => id !== key) : [...layout.value.hiddenSections, key],
})
const toggleCategory = (id, visible) => update({
  categoryIds: visible ? [...selectedIds.value, id] : selectedIds.value.filter((key) => key !== id),
})
const move = (field, values, index, offset) => {
  const reordered = [...values]
  const [item] = reordered.splice(index, 1)
  reordered.splice(index + offset, 0, item)
  update({ [field]: reordered })
}
</script>
