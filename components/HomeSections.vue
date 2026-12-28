<template>
  <div class="space-y-3">
    <template v-for="(section, sectionIndex) in visibleSections" :key="section.key">
      <CategoriesCarousel v-if="section.key === 'CATEGORIES'" :category-ids="layout.categoryIds" :alternate-dark="sectionIndex % 2 === 1" />
      <BrandsStrip v-else-if="section.key === 'BRANDS'" :alternate-dark="sectionIndex % 2 === 1" />
      <section
        v-else
        class="rounded-2xl px-4 py-4 sm:px-6 sm:py-5"
        :class="[greenSections.has(section.key) ? greenBackground : neutralBackground, sectionIndex % 2 === 1 ? 'dark:bg-[#183A34]' : 'dark:bg-[#102322]', 'dark:border dark:border-[#1E3835]']"
      >
        <div class="flex items-center justify-between mb-4 gap-4">
          <h2 class="text-2xl lg:text-3xl font-black text-ink dark:text-ink-inverse">
            {{ section.title }}
          </h2>
          <UButton
            color="neutral"
            variant="soft"
            trailing-icon="i-heroicons-arrow-left"
            :to="section.link || '/medications'"
          >
            مشاهده همه
          </UButton>
        </div>

        <div v-if="isCompact(section.key)" class="grid grid-flow-col auto-cols-[min(85vw,22rem)] grid-rows-[repeat(var(--section-rows),auto)] gap-3 overflow-x-auto sm:grid-flow-row sm:auto-cols-auto sm:grid-rows-none sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3" :style="{ '--section-rows': renderedRows(section) }">
          <article
            v-for="(product, index) in section.cards.slice(0, productLimit(section, 3))"
            :key="product.id"
            :class="{ 'sm:max-lg:hidden': index >= productLimit(section, 2) }"
            class="flex min-h-32 items-center gap-3 rounded-2xl border border-[#DEE7E8] bg-white p-3 sm:p-4 dark:border-[#2A3B37] dark:bg-[#18302D]"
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
            :to="section.link || '/medications'"
            class="flex min-h-32 items-center justify-center rounded-2xl border border-dashed border-[#237476] bg-[#F0F8F8] px-4 py-6 text-center font-bold text-[#237476] transition-colors hover:bg-[#DBEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:border-brand-400 dark:bg-brand-950/40 dark:text-brand-200 dark:hover:bg-brand-900"
          >
            {{ section.key === 'NEAR_EXPIRY' ? 'همهٔ زودمصرف‌ها' : 'همهٔ محصولات' }}
          </NuxtLink>
        </div>
        <div v-else class="grid grid-flow-col auto-cols-[min(68vw,14rem)] grid-rows-[repeat(var(--section-rows),auto)] gap-3 overflow-x-auto sm:grid-flow-row sm:auto-cols-auto sm:grid-rows-none sm:grid-cols-2 sm:overflow-visible md:grid-cols-3 lg:grid-cols-4" :style="{ '--section-rows': renderedRows(section) }" dir="rtl">
          <article
            v-for="(product, index) in section.cards.slice(0, productLimit(section, 4))"
            :key="product.id"
            :class="[{
              'sm:max-md:hidden': index >= productLimit(section, 2),
              'md:max-lg:hidden': index >= productLimit(section, 3),
            }, index === 0 && isLargeFirst(section.key) ? 'md:col-span-2 md:flex-row-reverse md:gap-4 md:bg-[#DBF3ED] dark:md:bg-[#20423D]' : '']"
            class="flex h-72 min-w-0 snap-start flex-col rounded-2xl bg-white p-2.5 shadow-sm dark:bg-[#18302D]"
          >
            <NuxtLink :to="productLink(product)" class="block overflow-hidden rounded-xl bg-white md:shrink-0" :class="index === 0 && isLargeFirst(section.key) ? 'md:w-1/2' : ''">
              <img v-if="product.image" :src="product.image" :alt="product.nameFa" loading="lazy" class="h-36 w-full object-contain" :class="index === 0 && isLargeFirst(section.key) ? 'md:!h-48' : ''" />
              <div v-else class="grid h-36 place-items-center" :class="index === 0 && isLargeFirst(section.key) ? 'md:!h-48' : ''"><UIcon name="i-heroicons-cube" class="size-10 text-brand-700/40" /></div>
            </NuxtLink>
            <div class="flex min-w-0 flex-1 flex-col justify-between gap-2 px-1 pb-3 pt-2 text-right">
              <div>
                <span v-if="index === 0 && section.key === 'SPECIAL' && isLargeFirst(section.key)" class="mb-3 inline-block rounded-full bg-[#102C28] px-4 py-1 text-sm font-bold text-white">انتخاب ویژه</span>
                <NuxtLink :to="productLink(product)" class="block"><h3 class="line-clamp-2 text-sm font-bold leading-5 text-[#102C28] dark:text-white">{{ product.nameFa || 'نام محصول' }}</h3></NuxtLink>
                <p v-if="product.expiryLabel" class="mt-1 text-xs text-amber-800 dark:text-amber-300">{{ product.expiryLabel }}</p>
                <p v-if="!product.inStock" class="mt-1 text-xs text-error">ناموجود</p>
                <p v-if="product.discountPercent" class="mt-1 text-xs font-bold text-rose-700 dark:text-rose-300">{{ formatCount(product.discountPercent) }}٪ تخفیف</p>
              </div>
              <div class="flex items-end justify-between gap-2">
                <div v-if="hasPrice(product)" class="text-right">
                  <del v-if="product.originalPrice > product.price" class="block text-xs text-gray-500">{{ formatPrice(product.originalPrice) }}</del>
                  <span class="font-black text-[#102C28] dark:text-white"><span v-if="product.hasVariants" class="text-xs font-normal">از </span>{{ formatCount(product.price) }} <span class="text-xs font-normal">تومان</span></span>
                </div>
                <span v-else class="text-xs text-gray-500">به‌زودی قیمت‌گذاری</span>
                <button v-if="product.inStock && hasPrice(product)" type="button" class="grid size-10 shrink-0 place-items-center rounded-full bg-[#102C28] text-white hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600" :aria-label="(product.hasVariants ? 'انتخاب گزینه‌ها برای ' : 'افزودن به سبد خرید: ') + (product.nameFa || 'محصول')" @click="addToCart(product)"><UIcon name="i-heroicons-plus" class="size-5" /></button>
              </div>
            </div>
          </article>
          <NuxtLink :to="section.link || '/medications'" class="flex h-72 min-w-0 snap-start items-center justify-center rounded-2xl border border-dashed border-brand-500 p-4 text-center font-bold text-brand-700 dark:text-brand-200">{{ section.key === 'NEAR_EXPIRY' ? 'همهٔ زودمصرف‌ها' : 'همهٔ محصولات' }}</NuxtLink>
        </div>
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
import { HOME_DISPLAY_MODES, HOME_SECTION_LABELS, readHomeLayout } from '@/utils/homeLayout'

const greenSections = new Set(['TIMED_OFFER', 'MOST_DISCOUNTED', 'POPULAR', 'NEAR_EXPIRY'])
const greenBackground = 'bg-mint dark:bg-mint-dark'
const neutralBackground = 'border border-line-soft bg-white dark:border-line-soft-dark dark:bg-card-dark'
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

const layout = computed(() => readHomeLayout(profile.value?.homeLayout))
const manualIds = computed(() => layout.value.featuredGoodsIds)
const { data: manualGoods } = useAsyncData(
  'storefront-manual-home-goods',
  async () => {
    const ids = [...new Set(Object.values(manualIds.value).flatMap((value) => value ?? []))]
    const results = await Promise.allSettled(ids.map((id) => $api.goods.getGoods({ data: { id: Number(id) } })))
    return Object.fromEntries(results.flatMap((result, index) => {
      if (result.status !== 'fulfilled' || !result.value?.data?.data) return []
      const goods = result.value.data.data
      const image = goods.attachments?.find((item) => item.isPrimary) ?? goods.attachments?.[0]
      return [[ids[index], toProductCard({ ...goods, imageUrl: image?.url ?? goods.imageUrl,
        quantityOnHand: goods.availableQuantity, variantCount: goods.isModel ? Math.max(2, goods.variants?.length ?? 0) : 0,
        minPrice: goods.minPrice ?? goods.price })]]
    }))
  },
  { server: false, default: () => ({}), watch: [manualIds] }
)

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
const isCompact = (key) => layout.value.displayModes[key] === HOME_DISPLAY_MODES.COMPACT
const isLargeFirst = (key) => layout.value.largeFirstCards[key]
const renderedRows = (section) => Math.min(layout.value.visibleRows[section.key], section.cards.length)
const productLimit = (section, columns) => Math.max(
  1,
  layout.value.visibleRows[section.key] * columns - 1 - (!isCompact(section.key) && isLargeFirst(section.key) && columns >= 3 ? 1 : 0)
)
const enabledKeys = computed(() =>
  layout.value.sectionOrder.filter((key) => !layout.value.hiddenSections.includes(key))
)
const productSectionsEnabled = computed(() =>
  enabledKeys.value.some((key) => key !== 'CATEGORIES' && key !== 'BRANDS')
)
const visibleSections = computed(() => {
  const byKey = new Map(sections.value.map((section) => [section.key, section]))
  for (const key of ['SPECIAL', 'POPULAR', 'MOST_VIEWED']) {
    const ids = manualIds.value[key]
    if (ids === null) continue
    const cards = ids.map((id) => manualGoods.value?.[id]).filter(Boolean)
    if (cards.length) byKey.set(key, { key, title: HOME_SECTION_LABELS[key], link: HOME_SECTION_LINKS[key] ?? null, cards })
    else byKey.delete(key)
  }
  byKey.set('CATEGORIES', { key: 'CATEGORIES' })
  byKey.set('BRANDS', { key: 'BRANDS' })
  return enabledKeys.value.map((key) => byKey.get(key)).filter(Boolean)
})
</script>
