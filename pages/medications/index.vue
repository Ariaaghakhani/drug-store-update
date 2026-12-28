<template>
  <UContainer>
    <div class="py-5 sm:py-8 lg:py-10">
      <!-- Page Header -->
      <div class="mb-6 rounded-3xl border border-brand-100 dark:border-gray-800 bg-gradient-to-bl from-brand-50 via-white to-white dark:from-gray-900 dark:via-gray-900 dark:to-gray-950 px-5 py-6 sm:px-8 sm:py-8">
        <h1 class="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-2">
          <template v-if="state.search">
            نتایج <span class="text-brand-500">جستجو</span>
          </template>
          <template v-else>
            همه <span class="text-brand-500">محصولات</span>
          </template>
        </h1>
        <p class="text-sm sm:text-base text-gray-600 dark:text-gray-400">
          <template v-if="state.search">برای «{{ state.search }}»</template>
          <template v-else>جستجو و انتخاب محصولات سلامت، دارویی و بهداشتی</template>
        </p>

      <!-- Search + sort -->
      <form class="mt-5 flex gap-2 sm:gap-3 max-w-3xl" @submit.prevent="submitSearch">
        <UInput
          v-model="searchInput"
          placeholder="جستجو در محصولات..."
          size="xl"
          icon="i-heroicons-magnifying-glass"
          class="flex-1"
        />
        <UButton type="submit" size="xl" color="primary" icon="i-heroicons-magnifying-glass">
          جستجو
        </UButton>
      </form>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] gap-5 xl:gap-7 items-start">
        <!-- Filters -->
        <aside class="space-y-4 lg:sticky lg:top-24">
          <UButton
            color="neutral"
            variant="soft"
            block
            class="lg:hidden"
            icon="i-heroicons-adjustments-horizontal"
            @click="showFilters = !showFilters"
          >
            {{ showFilters ? 'بستن فیلترها' : 'فیلترها' }}
            <span v-if="activeCount > 0">({{ activeCount.toLocaleString('fa-IR') }})</span>
          </UButton>

          <div :class="showFilters ? 'block' : 'hidden lg:block'">
            <SearchFilters
              :state="state"
              :facets="facets"
              :brands="filterBrands"
              :categories="summaryCategories"
              :loading="filtersLoading"
              @change="go"
            />
          </div>
        </aside>

        <!-- Results -->
        <section class="min-w-0 space-y-5">
          <div class="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-3 sm:p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <p class="text-sm font-bold text-gray-700 dark:text-gray-200 min-h-5" aria-live="polite">
                <template v-if="!fetching && !failed">{{ totalElements.toLocaleString('fa-IR') }} محصول</template>
                <template v-else-if="fetching">در حال دریافت محصولات...</template>
              </p>
              <div class="flex items-center gap-1 rounded-xl bg-gray-100 p-1 dark:bg-gray-800" role="group" aria-label="نوع نمایش محصولات">
                <UButton
                  v-for="option in viewOptions"
                  :key="option.value"
                  :icon="option.icon"
                  size="sm"
                  :color="cardStyle === option.value ? 'primary' : 'neutral'"
                  :variant="cardStyle === option.value ? 'solid' : 'ghost'"
                  :aria-pressed="cardStyle === option.value"
                  :aria-label="option.label"
                  :title="option.label"
                  class="rounded-lg"
                  @click="viewPreference = option.value"
                >
                  <span class="hidden sm:inline">{{ option.label }}</span>
                </UButton>
              </div>
              <UButton v-if="activeCount > 0" color="neutral" variant="ghost" size="sm" icon="i-heroicons-x-mark" @click="clearFilters">
                پاک کردن فیلترها ({{ activeCount.toLocaleString('fa-IR') }})
              </UButton>
            </div>
            <div class="flex flex-wrap items-center gap-x-1 gap-y-2" aria-label="مرتب‌سازی محصولات">
              <span class="shrink-0 text-xs font-medium text-gray-500 flex items-center gap-1">
                <UIcon name="i-heroicons-bars-arrow-down" class="size-4" /> مرتب‌سازی
              </span>
              <UButton
                v-for="item in sortItems"
                :key="item.value"
                :color="(state.sort || 'DEFAULT') === item.value ? 'primary' : 'neutral'"
                :variant="(state.sort || 'DEFAULT') === item.value ? 'soft' : 'ghost'"
                :aria-pressed="(state.sort || 'DEFAULT') === item.value"
                size="sm"
                class="shrink-0 rounded-full whitespace-nowrap"
                @click="changeSort(item.value)"
              >
                {{ item.label }}
              </UButton>
            </div>
          </div>

          <!-- Failed load: never show as "no results" -->
          <div v-if="failed" class="text-center py-20">
            <UIcon
              name="i-heroicons-exclamation-triangle"
              class="w-20 h-20 text-gray-300 dark:text-gray-600 mx-auto mb-4"
            />
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {{ searchUnavailable ? 'سرویس جستجو موقتاً در دسترس نیست' : 'دریافت محصولات ناموفق بود' }}
            </h3>
            <p class="text-gray-600 dark:text-gray-400 mb-6">
              {{ searchUnavailable ? 'کمی بعد دوباره تلاش کنید' : 'اتصال به سرور برقرار نشد. لطفاً دوباره تلاش کنید' }}
            </p>
            <UButton color="neutral" variant="soft" icon="i-heroicons-arrow-path" @click="refresh()">
              تلاش دوباره
            </UButton>
          </div>

          <ProductGrid
            v-else
            class="transition-opacity"
            :class="refreshing ? 'opacity-50' : ''"
            :products="products"
            :loading="loading"
            :skeleton-count="PAGE_SIZE"
             :card-style="cardStyle"
            :grid-class="productGridClass"
            @add-to-cart="addToCart"
          >
            <template v-if="activeCount > 0 || state.search" #empty-action>
              <!-- BACK's "did you mean": only offered when the search found nothing -->
              <UButton
                v-if="correction"
                class="mt-6 me-2"
                color="primary"
                icon="i-heroicons-light-bulb"
                @click="go({ ...state, search: correction, page: 1 })"
              >
                منظورتان «{{ correction }}» بود؟
              </UButton>
              <UButton class="mt-6" color="neutral" variant="soft" @click="go({ ...emptySearchState() })">
                پاک کردن جستجو و فیلترها
              </UButton>
            </template>
          </ProductGrid>

          <div v-if="!loading && !failed && totalPages > 1" class="flex justify-center pt-6">
            <UPagination
              :page="state.page"
              :total="totalElements"
              :items-per-page="PAGE_SIZE"
              @update:page="setPage"
            />
          </div>
        </section>
      </div>
    </div>
  </UContainer>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const PAGE_SIZE = 12

const viewOptions = [
  { value: 'vertical', label: 'عمودی', icon: 'i-heroicons-squares-2x2' },
  { value: 'horizontal', label: 'افقی', icon: 'i-heroicons-rectangle-stack' },
]
const viewPreference = useCookie('product-list-view', { default: () => 'vertical', maxAge: 60 * 60 * 24 * 365, path: '/' })
const cardStyle = computed(() => viewPreference.value === 'horizontal' ? 'horizontal' : 'vertical')
const productGridClass = computed(() => cardStyle.value === 'horizontal'
  ? 'grid grid-cols-1 xl:grid-cols-2 gap-3 sm:gap-4'
  : 'grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4'
)


const route = useRoute()
const router = useRouter()
const { $api } = useNuxtApp()
const { addToCart } = useAddToCart()

// The URL is the single source of truth: every search/filter/sort/page change is a route change.
const state = computed(() => parseSearchQuery(route.query))
const activeCount = computed(() => activeFilterCount(state.value))
const clearFilters = () => go({ ...emptySearchState(), search: state.value.search, sort: state.value.sort })

const go = (next, { replace = false } = {}) => {
  const location = { path: '/medications', query: buildSearchQuery(next) }
  return replace ? router.replace(location) : router.push(location)
}

// ---------- search box ----------
// Search as you type: the results follow the input after a short pause. Typing replaces the history entry (one back
// press leaves the page, not every keystroke); Enter / the button search at once.
const SEARCH_DEBOUNCE_MS = 350
const searchInput = ref('')
let searchTimer = null

const cancelPendingSearch = () => {
  clearTimeout(searchTimer)
  searchTimer = null
}

// the URL changed (back button, hero search, "clear") → mirror it, but never rewrite what the user is mid-typing
watch(
  () => state.value.search,
  (value) => {
    if (searchInput.value.trim() !== value) searchInput.value = value
  },
  { immediate: true }
)

watch(searchInput, (value) => {
  const text = value.trim()
  cancelPendingSearch()
  if (text === state.value.search) return
  searchTimer = setTimeout(() => go({ ...state.value, search: text, page: 1 }, { replace: true }), SEARCH_DEBOUNCE_MS)
})

const submitSearch = () => {
  cancelPendingSearch()
  go({ ...state.value, search: searchInput.value.trim(), page: 1 })
}

onBeforeUnmount(cancelPendingSearch)

// ---------- sort ----------
// RELEVANCE only means something with a search text; without one BACK sorts newest-first
const sortItems = computed(() => [
  { label: 'پیش‌فرض', value: 'DEFAULT' },
  ...SORT_OPTIONS.filter((option) => option.value !== 'RELEVANCE' || state.value.search),
])

const changeSort = (value) => go({
  ...state.value,
  sort: value === 'DEFAULT' ? '' : value,
  page: 1,
})

// ---------- results ----------
const searchRequest = computed(() => toSearchRequest(state.value, { size: PAGE_SIZE }))

const { data: results, status, error, refresh } = useAsyncData(
  'storefront-search',
  async () => (await $api.search.searchGoods({ data: searchRequest.value })).data.data,
  { server: false, watch: [searchRequest] }
)

const fetching = computed(() => status.value === 'idle' || status.value === 'pending')
// skeletons only for the first load; a re-search keeps the previous results on screen (dimmed) until the new ones land
const loading = computed(() => fetching.value && !results.value)
const refreshing = computed(() => fetching.value && Boolean(results.value))
const failed = computed(() => Boolean(error.value) && !fetching.value)
// 503 search.goods.index.unavailable: the search index isn't ready, not a connection problem
const searchUnavailable = computed(
  () => error.value?.response?.status === 503 || error.value?.response?.data?.errorCode === 'search.goods.index.unavailable'
)
const products = computed(() => (results.value?.content ?? []).map((doc) => toProductCard(doc)))
const totalElements = computed(() => results.value?.totalElements ?? 0)
const totalPages = computed(() => results.value?.totalPages ?? 0)

const setPage = (page) => {
  go({ ...state.value, page })
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}

// ---------- filters ----------
const showFilters = ref(false)

const { data: brands } = useAsyncData(
  'storefront-filter-brands',
  async () => (await $api.storefront.listBrands({})).data.data ?? [],
  { server: false, default: () => [] }
)

// Facet counts follow the active query but not its page or sort, so those two don't refetch them.
const facetsKey = computed(() => JSON.stringify(toSearchRequest({ ...state.value, sort: '' }, { withPaging: false })))

const { data: facets, status: facetsStatus } = useAsyncData(
  'storefront-facets',
  async () => {
    try {
      const body = toSearchRequest({ ...state.value, sort: '' }, { withPaging: false })
      return (await $api.search.searchGoodsFacets({ data: body })).data.data ?? []
    } catch {
      return [] // filters are optional; the list still works without them
    }
  },
  { server: false, default: () => [], watch: [facetsKey] }
)

// Category counts for the filter panel (BACK's category tree is login-only, this summary is public). Built without the
// category/brand filters so the list stays complete while one is picked; failure just hides the group.
const summaryKey = computed(() =>
  JSON.stringify(toSearchRequest({ ...state.value, sort: '', categoryId: null, brandIds: [] }, { withPaging: false }))
)

const { data: filterSummary } = useAsyncData(
  'storefront-summary-categories',
  async () => {
    try {
      const body = toSearchRequest({ ...state.value, sort: '', categoryId: null, brandIds: [] }, { withPaging: false })
      return (await $api.search.searchGoodsSummary({ data: body })).data.data ?? {}
    } catch {
      return {}
    }
  },
  { server: false, default: () => ({}), watch: [summaryKey] }
)

const summaryCategories = computed(() => filterSummary.value?.categories ?? [])
const filterBrands = computed(() => {
  const available = new Map((brands.value ?? []).map(brand => [brand.id, brand]))
  for (const brand of filterSummary.value?.brands ?? []) {
    available.set(brand.id, { ...available.get(brand.id), ...brand, goodsCount: brand.count })
  }
  return [...available.values()]
})

// "Did you mean …?" for a text search that found nothing (BACK: empty `suggestion` = nothing to offer)
const noResults = computed(() => Boolean(state.value.search) && !fetching.value && !failed.value && totalElements.value === 0)

const { data: correction } = useAsyncData(
  'storefront-search-correction',
  async () => {
    if (!noResults.value) return ''
    try {
      const response = await $api.search.getSearchCorrection({ params: { keyword: state.value.search } })
      const suggestion = response.data.data?.suggestion ?? ''
      return suggestion && suggestion !== state.value.search ? suggestion : ''
    } catch {
      return ''
    }
  },
  { server: false, default: () => '', watch: [noResults, () => state.value.search] }
)

// Only the very first load shows skeletons; later refreshes keep the panel in place so it doesn't flicker
const filtersLoading = computed(
  () => (facetsStatus.value === 'idle' || facetsStatus.value === 'pending') && facets.value.length === 0
)

useHead({
  title: computed(() => (state.value.search ? `جستجوی ${state.value.search} | داروخانه آنلاین` : 'همه محصولات | داروخانه آنلاین')),
})
</script>
