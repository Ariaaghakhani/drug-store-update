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
            :class="horizontalSections.has(section.key) && {
              'max-md:hidden': section.cards.length >= 2,
              'md:max-lg:hidden': section.cards.length >= 5,
              'lg:hidden': section.cards.length >= 8,
            }"
            color="neutral"
            variant="soft"
            trailing-icon="i-heroicons-arrow-left"
            :to="section.link"
          >
            مشاهده همه
          </UButton>
        </div>

        <div v-if="horizontalSections.has(section.key)" class="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="(product, index) in section.cards.slice(0, 8)"
            :key="product.id"
            :class="{ 'max-md:hidden': index >= 2, 'md:max-lg:hidden': index >= 5 }"
            class="flex min-h-32 items-center gap-3 rounded-2xl border border-[#DEE7E8] bg-white p-3 sm:p-4 dark:border-[#2A3B37] dark:bg-[#171F1E]"
          >
            <NuxtLink
              :to="productLink(product)"
              class="flex min-w-0 flex-1 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <div class="grid size-18 shrink-0 place-items-center overflow-hidden rounded-xl sm:size-22 xl:size-26" :class="product.image ? 'bg-white' : 'bg-[#F0F4F3] dark:bg-gray-800'">
                <img v-if="product.image" :src="product.image" alt="" loading="lazy" class="size-full object-contain" />
                <UIcon v-else name="i-heroicons-cube" class="size-8 text-brand-700/60 dark:text-brand-300/70" aria-hidden="true" />
              </div>
              <div dir="rtl" class="min-w-0 flex-1 space-y-1 text-right">
                <h3 class="line-clamp-2 break-words text-sm leading-6 font-bold text-[#172334] hover:text-brand-700 dark:text-[#F1F5F9] dark:hover:text-brand-300">
                  {{ product.nameFa || 'نام محصول' }}
                </h3>
                <p v-if="!product.inStock" class="text-xs text-error">ناموجود</p>
                <p v-else-if="product.expiryLabel" class="text-xs text-amber-800 dark:text-amber-300">
                  {{ product.expiryLabel }}
                </p>
                <template v-if="hasPrice(product)">
                  <del v-if="product.originalPrice > product.price" class="block text-xs text-gray-500 dark:text-gray-400">
                    {{ formatPrice(product.originalPrice) }}
                  </del>
                  <p class="flex flex-wrap items-baseline gap-x-1 text-xs font-bold text-brand-900 dark:text-brand-200">
                    <span v-if="product.hasVariants" class="font-medium">از</span>
                    <span class="whitespace-nowrap">{{ formatCount(product.price) }} تومان</span>
                  </p>
                </template>
                <p v-else class="text-xs text-gray-600 dark:text-gray-400">به‌زودی قیمت‌گذاری</p>
              </div>
            </NuxtLink>

            <div class="grid w-13 shrink-0 place-items-center">
              <button
                v-if="product.inStock && hasPrice(product)"
                type="button"
                :aria-label="(product.hasVariants ? 'انتخاب گزینه‌ها برای ' : 'افزودن به سبد خرید: ') + (product.nameFa || 'محصول')"
                class="flex min-h-11 w-full flex-col items-center justify-center gap-0.5 rounded-xl bg-[#DBEFED] text-[#237476] transition-colors hover:bg-brand-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:bg-brand-900 dark:text-brand-200 dark:hover:bg-brand-800"
                @click="addToCart(product)"
              >
                <UIcon name="i-heroicons-plus" class="size-5" aria-hidden="true" />
                <span class="text-[0.6875rem] font-bold leading-none">{{ product.hasVariants ? 'انتخاب' : 'افزودن' }}</span>
              </button>
            </div>
          </article>
          <NuxtLink
            v-if="section.link && section.cards.length >= 2"
            :to="section.link"
            :class="{
              'max-md:flex': section.cards.length >= 2,
              'md:max-lg:flex': section.cards.length >= 5,
              'lg:flex': section.cards.length >= 8,
            }"
            class="hidden min-h-32 items-center justify-center rounded-2xl border border-dashed border-[#237476] bg-[#F0F8F8] px-4 py-6 text-center font-bold text-[#237476] transition-colors hover:bg-[#DBEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:border-brand-400 dark:bg-brand-950/40 dark:text-brand-200 dark:hover:bg-brand-900"
          >
            {{ section.key === 'NEAR_EXPIRY' ? 'همهٔ زودمصرف‌ها' : 'همهٔ محصولات' }}
          </NuxtLink>
        </div>
        <ProductGrid v-else :products="section.cards" @add-to-cart="addToCart" />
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

const horizontalSections = new Set(['NEWEST', 'NEAR_EXPIRY'])
const greenSections = new Set(['TIMED_OFFER', 'MOST_DISCOUNTED', 'POPULAR', 'NEAR_EXPIRY'])
const greenBackground = 'bg-[#F1F8F4] dark:bg-[#1A2823]'
const neutralBackground = 'border border-[#E6ECEA] bg-white dark:border-[#2A3B37] dark:bg-[#171F1E]'
// Home page product sections: GET api/storefront/home. BACK returns them already ordered (timed offer, most discounted,
// special, best selling, newest, popular, most viewed, near expiry) and drops any section that is off or empty.
// The near-expiry section also needs the store's `expiryRequired` flag, so it is hidden until the profile says so.
const { $api } = useNuxtApp()
const { expiryRequired, profile } = useStoreProfile()
const { addToCart } = useAddToCart()
const { formatCount, formatPrice } = useFormat()

const productLink = (product) => `/medications/${product.linkId ?? product.id}`
const hasPrice = (product) => Number.isFinite(product.price) && product.price > 0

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
