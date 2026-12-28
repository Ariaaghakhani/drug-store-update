<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 class="text-xl font-black text-gray-950 dark:text-white">داشبورد مالک</h1>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">وضعیت فروش، کاربران و دسته‌بندی کالاها</p>
      </div>
      <div class="flex rounded-xl bg-gray-100 p-1 dark:bg-gray-800" role="group" aria-label="بازهٔ آمار داشبورد">
        <button v-for="option in periods" :key="option.value" type="button" class="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors" :class="period === option.value ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'" :aria-pressed="period === option.value" @click="period = option.value">{{ option.label }}</button>
      </div>
    </div>

    <DashboardShortcuts />

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <UCard :ui="{ body: 'p-4 sm:p-5' }" class="min-w-0">
        <div class="flex items-center justify-between gap-2"><span class="text-xs text-gray-500 dark:text-gray-400">درآمد این ماه</span><span class="grid size-9 place-items-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"><UIcon name="i-heroicons-banknotes" class="size-5" /></span></div>
        <USkeleton v-if="revenueSummaryPending" class="mt-4 h-7 w-32" />
        <template v-else><p class="mt-4 truncate text-xl font-black text-gray-950 dark:text-white">{{ formatPrice(revenueSummary?.periodRevenue ?? 0) }}</p><p v-if="revenueSummary?.revenueGrowthPercent != null" class="mt-1 text-xs" :class="revenueSummary.revenueGrowthPercent >= 0 ? 'text-success' : 'text-error'">{{ revenueSummary.revenueGrowthPercent >= 0 ? '+' : '' }}{{ formatCount(revenueSummary.revenueGrowthPercent) }}٪ نسبت به ماه قبل</p><p v-else class="mt-1 text-xs text-gray-500 dark:text-gray-400">مقایسه با ماه قبل ندارد</p></template>
      </UCard>
      <UCard :ui="{ body: 'p-4 sm:p-5' }" class="min-w-0">
        <div class="flex items-center justify-between gap-2"><span class="text-xs text-gray-500 dark:text-gray-400">{{ salesLabel }}</span><span class="grid size-9 place-items-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"><UIcon name="i-heroicons-chart-bar" class="size-5" /></span></div>
        <USkeleton v-if="salesPending" class="mt-4 h-7 w-32" />
        <template v-else><p class="mt-4 truncate text-xl font-black text-gray-950 dark:text-white">{{ formatPrice(salesTotal) }}</p><p v-if="period !== 'all'" class="mt-1 text-xs text-gray-500 dark:text-gray-400">{{ formatCount(salesOrderCount) }} سفارش پرداخت‌شده</p></template>
      </UCard>
      <UCard :ui="{ body: 'p-4 sm:p-5' }" class="min-w-0">
        <div class="flex items-center justify-between gap-2"><span class="text-xs text-gray-500 dark:text-gray-400">پرفروش‌ترین کالا</span><span class="grid size-9 place-items-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"><UIcon name="i-heroicons-cube" class="size-5" /></span></div>
        <USkeleton v-if="topProductsPending" class="mt-4 h-7 w-32" />
        <template v-else-if="topProduct"><p class="mt-4 truncate text-base font-black text-gray-950 dark:text-white">{{ topProduct.nameFa }}</p><p class="mt-1 text-xs text-gray-500 dark:text-gray-400">{{ formatCount(topProduct.unitsSold) }} عدد فروخته‌شده</p></template>
        <p v-else class="mt-4 text-sm text-gray-500 dark:text-gray-400">داده‌ای وجود ندارد</p>
      </UCard>
      <UCard :ui="{ body: 'p-4 sm:p-5' }" class="min-w-0">
        <div class="flex items-center justify-between gap-2"><span class="text-xs text-gray-500 dark:text-gray-400">فعال‌ترین کارمند</span><span class="grid size-9 place-items-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"><UIcon name="i-heroicons-users" class="size-5" /></span></div>
        <USkeleton v-if="staffActivityPending" class="mt-4 h-7 w-32" />
        <template v-else-if="topStaff"><p class="mt-4 truncate text-base font-black text-gray-950 dark:text-white">{{ topStaff.fullName }}</p><p class="mt-1 text-xs text-gray-500 dark:text-gray-400">{{ formatCount(topStaff.actionCount) }} فعالیت</p></template>
        <p v-else class="mt-4 text-sm text-gray-500 dark:text-gray-400">داده‌ای وجود ندارد</p>
      </UCard>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-5">
      <DashboardColumnChart
        class="lg:col-span-3"
        title="روند فروش"
        :caption="trendCaption"
        :labels="salesTrendChart?.labels ?? []"
        :values="salesTrendChart?.values ?? []"
        :line-values="salesTrendChart?.orderCounts ?? []"
        value-label="مبلغ فروش"
        line-label="تعداد سفارش"
        :format-value="formatPrice"
        :format-line="(value) => `${formatCount(value)} سفارش`"
        :loading="salesTrendChartPending"
      />
      <DashboardBarList
        class="lg:col-span-2"
        title="پرفروش‌ترین کالاها"
        caption="بر اساس تعداد فروش"
        :items="topProductBars"
        :loading="topProductsPending"
      />
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-5">
      <UCard :ui="{ body: 'p-5' }" class="lg:col-span-3">
        <div class="mb-5 flex items-center justify-between gap-2"><h2 class="text-sm font-bold text-gray-950 dark:text-white">تعداد کالا بر اساس دسته‌بندی</h2><span class="text-xs text-gray-500 dark:text-gray-400">مجموع {{ formatCount(categoryTotal) }} کالا</span></div>
        <div v-if="categoryChartPending" class="space-y-5"><USkeleton v-for="i in 5" :key="i" class="h-9 w-full" /></div>
        <div v-else-if="categoryChartError" class="py-12 text-center"><p class="mb-3 text-sm text-error">دریافت آمار دسته‌بندی ناموفق بود</p><UButton size="sm" variant="soft" @click="refreshCategoryChart()">تلاش دوباره</UButton></div>
        <p v-else-if="!categoryBars.length" class="py-16 text-center text-sm text-gray-500 dark:text-gray-400">داده‌ای برای نمایش وجود ندارد</p>
        <div v-else class="space-y-5">
          <div v-for="bar in categoryBars.slice(0, 6)" :key="bar.id" class="space-y-2">
            <div class="flex items-center justify-between gap-3 text-xs"><span class="min-w-0 truncate text-gray-900 dark:text-gray-200">{{ bar.label }}</span><span class="shrink-0 font-semibold text-gray-700 dark:text-gray-300">{{ formatCount(bar.value) }} <span class="font-normal text-gray-400">{{ categoryPercent(bar.value) }}٪</span></span></div>
            <div class="h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800"><div class="h-full rounded-full bg-brand-500 dark:bg-brand-400" :style="{ width: categoryBarWidth(bar.value) }" /></div>
          </div>
        </div>
      </UCard>
      <UCard :ui="{ body: 'p-5' }" class="lg:col-span-2">
        <h2 class="mb-5 text-sm font-bold text-gray-950 dark:text-white">وضعیت کاربران</h2>
        <USkeleton v-if="userActivityChartPending" class="mx-auto size-36 rounded-full" />
        <div v-else-if="userActivityChartError" class="py-12 text-center"><p class="mb-3 text-sm text-error">دریافت آمار کاربران ناموفق بود</p><UButton size="sm" variant="soft" @click="refreshUserActivityChart()">تلاش دوباره</UButton></div>
        <p v-else-if="!userActivityBars.length" class="py-16 text-center text-sm text-gray-500 dark:text-gray-400">داده‌ای برای نمایش وجود ندارد</p>
        <div v-else class="flex flex-wrap items-center justify-center gap-6 py-3">
          <div class="relative grid size-36 shrink-0 place-items-center rounded-full" :style="{ background: `conic-gradient(#2c7a7b ${activePercent}%, ${currentMode === 'dark' ? '#374151' : '#e5e7eb'} ${activePercent}% 100%)` }"><div class="grid size-24 place-items-center rounded-full bg-white text-center dark:bg-gray-900"><div><p class="text-xl font-black text-gray-950 dark:text-white">{{ formatCount(userTotal) }}</p><p class="text-xs text-gray-500 dark:text-gray-400">کاربر</p></div></div></div>
          <div class="min-w-28 space-y-3"><div v-for="(bar, index) in userActivityBars" :key="bar.label" class="flex items-center justify-between gap-4 text-xs"><span class="flex items-center gap-2 text-gray-700 dark:text-gray-300"><span class="size-2.5 rounded-full" :class="index === activeBarIndex ? 'bg-brand-500' : 'bg-gray-300 dark:bg-gray-600'" />{{ bar.label }}</span><strong class="text-gray-950 dark:text-white">{{ formatCount(bar.value) }}</strong></div></div>
        </div>
      </UCard>
    </div>
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      <DashboardBarList
        title="فعال‌ترین کارکنان"
        :items="staffBars"
        :loading="staffActivityPending"
      />
      <DashboardBarList
        v-if="popularSearches !== null"
        title="بیشترین جستجوها"
        caption="۷ روز اخیر"
        :items="searchBars(popularSearches)"
        :loading="popularSearchesPending"
      />
      <DashboardBarList
        v-if="zeroResultSearches !== null"
        title="جستجوهای بی‌نتیجه"
        caption="کالایی که مشتری پیدا نکرد"
        tone="warning"
        :items="searchBars(zeroResultSearches)"
        :loading="zeroResultSearchesPending"
      />
    </div>
  </div>
</template>

<script setup>
import { useOwnerDashboard } from '@/composables/useOwnerDashboard'
import { useFormat } from '@/composables/useFormat'

const periods = [{ label: 'کلی', value: 'all' }, { label: 'امروز', value: 'today' }, { label: 'هفته', value: 'week' }, { label: 'ماه', value: 'month' }]
const period = ref('all')
const { userActivityChart, userActivityChartPending, userActivityChartError, refreshUserActivityChart, categoryChart, categoryChartPending, categoryChartError, refreshCategoryChart, revenueSummary, revenueSummaryPending, salesTrendChart, salesTrendChartPending, topProducts, topProductsPending, staffActivity, staffActivityPending } = useOwnerDashboard(period)
const { formatCount, formatPrice } = useFormat()
const colorMode = useColorMode()
const currentMode = computed(() => colorMode.value)
const salesLabel = computed(() => ({ all: 'کل فروش', today: 'فروش امروز', week: 'فروش این هفته', month: 'فروش این ماه' })[period.value])
const salesPending = computed(() => period.value === 'all' ? revenueSummaryPending.value : salesTrendChartPending.value)
const salesTotal = computed(() => period.value === 'all' ? Number(revenueSummary.value?.totalRevenue ?? 0) : salesTrendTotal.value)
const salesTrendTotal = computed(() => (salesTrendChart.value?.values ?? []).reduce((sum, value) => sum + Number(value ?? 0), 0))
const salesOrderCount = computed(() => (salesTrendChart.value?.orderCounts ?? []).reduce((sum, value) => sum + Number(value ?? 0), 0))
const { popularSearches, popularSearchesPending, zeroResultSearches, zeroResultSearchesPending } = useDemandInsights()
const trendCaption = computed(() => period.value === 'all' ? '۳۰ روز اخیر' : `${salesLabel.value}: ${formatPrice(salesTotal.value)}`)
const topProductBars = computed(() => (topProducts.value ?? []).map((row) => ({ key: row.goodsId, label: row.nameFa, value: row.unitsSold, display: `${formatCount(row.unitsSold)} عدد` })))
const staffBars = computed(() => (staffActivity.value ?? []).map((row) => ({ key: row.userId, label: row.fullName, value: row.actionCount, display: `${formatCount(row.actionCount)} فعالیت` })))
const searchBars = (rows) => (rows ?? []).map((row) => ({ key: row.queryText, label: row.queryText, value: row.count, display: `${formatCount(row.count)} بار` }))
const topProduct = computed(() => topProducts.value?.[0] ?? null)
const topStaff = computed(() => staffActivity.value?.[0] ?? null)
const userActivityBars = computed(() => (userActivityChart.value?.labels ?? []).map((label, index) => ({ label, value: Number(userActivityChart.value?.values?.[index] ?? 0) })))
const userTotal = computed(() => userActivityBars.value.reduce((sum, bar) => sum + bar.value, 0))
const activeBarIndex = computed(() => {
  const index = userActivityBars.value.findIndex(({ label }) => {
    const text = String(label).toLowerCase()
    return (text.includes('فعال') && !text.includes('غیرفعال')) || text === 'active'
  })
  return index < 0 ? 0 : index
})
const activePercent = computed(() => userTotal.value ? Math.round((userActivityBars.value[activeBarIndex.value]?.value ?? 0) / userTotal.value * 100) : 0)
const categoryBars = computed(() => (categoryChart.value?.categories ?? []).map((label, index) => ({ id: categoryChart.value?.categoryIds?.[index] ?? label, label, value: Number(categoryChart.value?.counts?.[index] ?? 0) })))
const categoryTotal = computed(() => categoryBars.value.reduce((sum, bar) => sum + bar.value, 0))
const maxCategory = computed(() => Math.max(1, ...categoryBars.value.map((bar) => bar.value)))
const categoryPercent = (value) => categoryTotal.value ? Math.round(value / categoryTotal.value * 100) : 0
const categoryBarWidth = (value) => `${Math.round(value / maxCategory.value * 100)}%`
</script>
