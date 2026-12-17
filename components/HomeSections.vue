<template>
  <div class="space-y-3">
    <template v-for="section in visibleSections" :key="section.key">
      <CategoriesCarousel v-if="section.key === 'CATEGORIES'" :category-ids="layout.categoryIds" />
      <BrandsStrip v-else-if="section.key === 'BRANDS'" />
      <section
        v-else
        class="rounded-2xl px-4 py-4 sm:px-6 sm:py-5"
        :class="greenSections.has(section.key) ? greenBackground : neutralBackground"
      >
        <div class="flex items-center justify-between mb-4 gap-4">
          <h2 class="text-2xl lg:text-3xl font-black text-[#172334] dark:text-[#F1F5F9]">
            {{ section.title }}
          </h2>
          <UButton
            v-if="section.link"
            color="neutral"
            variant="soft"
            trailing-icon="i-heroicons-arrow-left"
            :to="section.link"
          >
            مشاهده همه
          </UButton>
        </div>

        <ProductGrid :products="section.cards" @add-to-cart="addToCart" />
      </section>
    </template>

    <!-- Loading -->
    <section v-if="loading && productSectionsEnabled" key="sk" class="py-16 space-y-6">
      <USkeleton class="h-9 w-56 rounded-lg" />
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <USkeleton v-for="i in 4" :key="i" class="h-96 w-full rounded-xl" />
      </div>
    </section>

    <!-- Failed load: never read as "the store has nothing" -->
    <section v-else-if="failed && productSectionsEnabled" class="text-center py-20">
      <UIcon
        name="i-heroicons-exclamation-triangle"
        class="w-20 h-20 text-gray-300 dark:text-gray-600 mx-auto mb-4"
      />
      <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">
        دریافت محصولات ناموفق بود
      </h3>
      <p class="text-gray-600 dark:text-gray-400 mb-6">
        اتصال به سرور برقرار نشد. لطفاً دوباره تلاش کنید
      </p>
      <UButton color="neutral" variant="soft" icon="i-heroicons-arrow-path" @click="refresh()">
        تلاش دوباره
      </UButton>
    </section>

    <!-- Empty (every section off or empty) -->
    <section v-else-if="sections.length === 0 && productSectionsEnabled" class="text-center py-20">
      <UIcon
        name="i-heroicons-shopping-bag"
        class="w-20 h-20 text-gray-300 dark:text-gray-600 mx-auto mb-4"
      />
      <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">
        هنوز محصولی برای نمایش نیست
      </h3>
      <p class="text-gray-600 dark:text-gray-400 mb-6">
        به‌زودی محصولات فروشگاه اینجا نمایش داده می‌شود
      </p>
      <UButton color="primary" to="/medications" icon="i-heroicons-shopping-bag">
        مشاهده همه محصولات
      </UButton>
    </section>


  </div>
</template>

<script setup>
import { readHomeLayout } from '@/utils/homeLayout'

const greenSections = new Set(['TIMED_OFFER', 'MOST_DISCOUNTED', 'POPULAR', 'NEAR_EXPIRY'])
const greenBackground = 'bg-[#F1F8F4] dark:bg-[#1A2823]'
const neutralBackground = 'border border-[#E6ECEA] bg-white dark:border-[#2A3B37] dark:bg-[#171F1E]'
// Home page product sections: GET api/storefront/home. BACK returns them already ordered (timed offer, most discounted,
// special, best selling, newest, popular, most viewed, near expiry) and drops any section that is off or empty.
// The near-expiry section also needs the store's `expiryRequired` flag, so it is hidden until the profile says so.
const { $api } = useNuxtApp()
const { expiryRequired, profile } = useStoreProfile()
const { addToCart } = useAddToCart()

const { data, status, error, refresh } = useAsyncData(
  'storefront-home',
  async () => (await $api.storefront.getHome()).data.data,
  { server: false }
)

const loading = computed(() => status.value === 'idle' || status.value === 'pending')
const failed = computed(() => Boolean(error.value))

const sections = computed(() =>
  (data.value?.sections ?? [])
    .filter((section) => section.items?.length)
    .filter((section) => section.key !== 'NEAR_EXPIRY' || expiryRequired.value)
    .map((section) => ({
      key: section.key,
      title: section.title,
      link: HOME_SECTION_LINKS[section.key] ?? null,
      cards: section.items.map((item) => toProductCard(item)),
    }))
)
const layout = computed(() => readHomeLayout(profile.value?.homeLayout))
const enabledKeys = computed(() =>
  layout.value.sectionOrder.filter((key) => !layout.value.hiddenSections.includes(key))
)
const productSectionsEnabled = computed(() =>
  enabledKeys.value.some((key) => key !== 'CATEGORIES' && key !== 'BRANDS')
)
const visibleSections = computed(() => {
  const byKey = new Map(sections.value.map((section) => [section.key, section]))
  byKey.set('CATEGORIES', { key: 'CATEGORIES' })
  byKey.set('BRANDS', { key: 'BRANDS' })
  return enabledKeys.value.map((key) => byKey.get(key)).filter(Boolean)
})
</script>
