<template>
  <div ref="root" class="relative" dir="rtl">
    <div class="relative">
      <UIcon name="i-heroicons-magnifying-glass" aria-hidden="true" class="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-gray-500 dark:text-gray-400" />
      <input
        ref="input"
        v-model="query"
        type="search"
        autocomplete="off"
        role="combobox"
        aria-label="جستجو در منوهای پنل"
        :aria-controls="resultsId"
        :aria-expanded="open"
        :aria-activedescendant="open && results.length ? resultsId + '-result-' + activeIndex : undefined"
        placeholder="جستجو در منوهای پنل..."
        class="h-11 w-full rounded-xl border border-gray-200 bg-white ps-10 pe-14 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500 dark:focus:border-brand-400"
        @focus="open = true"
        @keydown.down.prevent="move(1)"
        @keydown.up.prevent="move(-1)"
        @keydown.enter.prevent="choose(results[activeIndex])"
        @keydown.esc="close"
      />
      <kbd class="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 rounded-md bg-gray-100 px-1.5 py-0.5 text-[11px] text-gray-500 dark:bg-gray-800 dark:text-gray-400">Ctrl K</kbd>
    </div>
    <div v-if="open" :id="resultsId" role="listbox" class="absolute inset-x-0 top-full z-50 mt-2 max-h-80 overflow-y-auto rounded-xl border border-gray-200 bg-white p-2 shadow-xl dark:border-gray-700 dark:bg-gray-900">
      <p v-if="!results.length" class="px-3 py-5 text-center text-sm text-gray-500 dark:text-gray-400">منوی مجازی پیدا نشد</p>
      <button
        v-for="(item, index) in results"
        :id="resultsId + '-result-' + index"
        :key="item.key"
        type="button"
        role="option"
        :aria-selected="index === activeIndex"
        class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-right hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-brand-500 dark:hover:bg-gray-800"
        :class="index === activeIndex ? 'bg-brand-50 dark:bg-brand-900/30' : ''"
        @mouseenter="activeIndex = index"
        @click="choose(item)"
      >
        <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-gray-100 text-brand-700 dark:bg-gray-800 dark:text-brand-300"><UIcon :name="item.icon" class="size-5" aria-hidden="true" /></span>
        <span class="min-w-0 flex-1"><span class="block truncate text-sm font-semibold text-gray-900 dark:text-white">{{ item.label }}</span><span class="block text-xs text-gray-500 dark:text-gray-400">{{ groupName(item) }}</span></span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { GROUP_LABELS } from '@/utils/panelMenus'

const props = defineProps({ items: { type: Array, required: true }, desktop: { type: Boolean, default: false } })
const route = useRoute()
const resultsId = useId()
const root = ref(null)
const input = ref(null)
const query = ref('')
const open = ref(false)
const activeIndex = ref(0)
const aliases = { products: 'کالا محصول', inventory: 'موجودی انبار', attributes: 'ویژگی محصول', imports: 'ورود اکسل', settings: 'تنظیمات', orders: 'سفارش' }
const normalize = (value) => String(value ?? '').toLocaleLowerCase('fa-IR').replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[\u064b-\u065f]/g, '').trim()
const groupName = (item) => GROUP_LABELS[item.group] ?? 'پنل کاربری'
const results = computed(() => {
  const term = normalize(query.value)
  const items = term
    ? props.items.filter((item) => normalize([item.label, groupName(item), aliases[item.key]].join(' ')).includes(term))
    : props.items
  return items.slice(0, 8)
})
watch(query, () => { activeIndex.value = 0 })
watch(() => route.path, () => close())
function close() { open.value = false; query.value = '' }
function move(offset) {
  if (!open.value) open.value = true
  if (results.value.length) activeIndex.value = (activeIndex.value + offset + results.value.length) % results.value.length
}
function choose(item) {
  if (!item) return
  close()
  navigateTo(item.to)
}
function onKeydown(event) {
  if (!(event.ctrlKey || event.metaKey) || event.code !== 'KeyK' && event.key?.toLowerCase() !== 'k') return
  if (window.matchMedia('(min-width: 768px)').matches !== props.desktop) return
  event.preventDefault()
  input.value?.focus()
  open.value = true
}
function onPointerDown(event) { if (root.value && !root.value.contains(event.target)) close() }
onMounted(() => { window.addEventListener('keydown', onKeydown, true); document.addEventListener('pointerdown', onPointerDown) })
onBeforeUnmount(() => { window.removeEventListener('keydown', onKeydown, true); document.removeEventListener('pointerdown', onPointerDown) })
</script>
