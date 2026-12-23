<template>
  <div class="space-y-3">
    <p class="text-xs text-gray-500 dark:text-gray-400">ترتیب از بالا به پایین در پنل، از راست به چپ در هدر سایت است.</p>
    <div v-for="(item, index) in items" :key="index" class="space-y-3 rounded-xl border border-gray-200 p-3 dark:border-gray-700">
      <div class="flex items-center justify-between gap-2">
        <UCheckbox :model-value="item.enabled" label="نمایش در سایت" :disabled="disabled" @update:model-value="change(index, { enabled: $event === true })" />
        <div class="flex gap-1">
          <UButton size="xs" variant="ghost" icon="i-heroicons-arrow-up" aria-label="انتقال به بالا" :disabled="disabled || index === 0" @click="move(index, -1)" />
          <UButton size="xs" variant="ghost" icon="i-heroicons-arrow-down" aria-label="انتقال به پایین" :disabled="disabled || index === items.length - 1" @click="move(index, 1)" />
          <UButton size="xs" color="error" variant="ghost" icon="i-heroicons-trash" aria-label="حذف منو" :disabled="disabled" @click="update(items.filter((_, position) => position !== index))" />
        </div>
      </div>
      <UFormField label="عنوان منو" required>
        <UInput :model-value="item.title" :disabled="disabled" class="w-full" @update:model-value="change(index, { title: $event })" />
      </UFormField>
      <UFormField label="منبع منو">
        <USelect :model-value="item.source" :items="MENU_SOURCES" :disabled="disabled" class="w-full" @update:model-value="change(index, { source: $event, target: $event === 'PAGE' ? '/' : '', scope: '' })" />
      </UFormField>
      <UFormField v-if="item.source === 'PAGE'" label="صفحه مقصد">
        <USelect :model-value="item.target" :items="MENU_PAGES" :disabled="disabled" class="w-full" @update:model-value="change(index, { target: $event })" />
      </UFormField>
      <UFormField v-else-if="item.source === 'LINK'" label="آدرس لینک" required>
        <UInput :model-value="item.target" dir="ltr" placeholder="/contact یا https://..." :disabled="disabled" class="w-full" @update:model-value="change(index, { target: $event })" />
      </UFormField>
      <UFormField v-else-if="item.source === 'CATEGORY_SCOPE'" label="حوزه دسته‌بندی" required>
        <USelect :model-value="item.scope" :items="scopeOptions" :loading="loadingScopes" :disabled="disabled" placeholder="انتخاب حوزه" class="w-full" @update:model-value="change(index, { scope: $event })" />
        <p v-if="scopeError" class="mt-1 text-xs text-error">دریافت حوزه‌ها ناموفق بود. <button type="button" class="underline" @click="loadScopes">تلاش دوباره</button></p>
        <NuxtLink to="/panel/categories" class="mt-1 block text-xs text-brand-600">مدیریت حوزه‌ها و دسته‌بندی‌ها</NuxtLink>
      </UFormField>
      <p v-else class="text-xs text-gray-500">زیرمنوها خودکار از دسته‌بندی‌های انتخاب‌شده برای نمایش دریافت می‌شوند.</p>
    </div>
    <UButton icon="i-heroicons-plus" variant="soft" :disabled="disabled" @click="update([...items, { title: '', source: 'PAGE', target: '/', enabled: true }])">افزودن منو</UButton>
  </div>
</template>

<script setup>
import { MENU_PAGES, MENU_SOURCES, readHeaderMenu, categoryScopeLabel } from '@/utils/headerMenu'

const props = defineProps({ modelValue: String, disabled: Boolean })
const emit = defineEmits(['update:modelValue'])
const items = computed(() => readHeaderMenu(props.modelValue))
const app = useNuxtApp()
const scopeOptions = ref([])
const loadingScopes = ref(false)
const scopeError = ref(false)
async function loadScopes() {
  loadingScopes.value = true
  scopeError.value = false
  try {
    const response = await app.$api.catalog.listCategoryScopes()
    scopeOptions.value = (response.data.data ?? []).map((scope) => ({ label: categoryScopeLabel(scope), value: scope.name }))
  } catch { scopeError.value = true }
  finally { loadingScopes.value = false }
}
onMounted(loadScopes)
const update = (next) => emit('update:modelValue', JSON.stringify(next))
const change = (index, patch) => update(items.value.map((item, position) => position === index ? { ...item, ...patch } : item))
function move(index, offset) {
  const next = [...items.value]
  const [item] = next.splice(index, 1)
  next.splice(index + offset, 0, item)
  update(next)
}
</script>
