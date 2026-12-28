<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="text-xl font-black text-gray-900 dark:text-white">
          داشبورد <span class="text-brand-500 dark:text-brand-400">مدیر</span>
        </h1>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
          خلاصه وضعیت کلی فروشگاه
        </p>
      </div>
    </div>

    <DashboardShortcuts />

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <UCard v-for="stat in summaryStats" :key="stat.key" :ui="{ body: 'p-4 sm:p-5' }">
        <div class="relative">
          <Transition name="sk">
            <div v-if="!summaryPending" key="content" class="flex items-center gap-3">
              <div
                :class="[
                  'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                  stat.bg,
                ]"
              >
                <UIcon :name="stat.icon" :class="['w-5 h-5', stat.iconColor]" />
              </div>
              <div class="min-w-0">
                <p class="text-xs text-gray-500 dark:text-gray-400">
                  {{ stat.label }}
                </p>
                <p class="mt-1 truncate text-lg font-black text-gray-900 dark:text-white">
                  {{ stat.value }}
                </p>
              </div>
            </div>
            <div v-else key="loading" class="flex items-center gap-3">
              <USkeleton class="w-10 h-10 rounded-lg flex-shrink-0" />
              <div class="space-y-2 flex-1">
                <USkeleton class="h-3 w-16" />
                <USkeleton class="h-4 w-14" />
              </div>
            </div>
          </Transition>
        </div>
      </UCard>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      <DashboardBarList
        title="ارزش موجودی انبار"
        :caption="marginCaption"
        :items="stockValueBars"
        :loading="summaryPending"
      />
      <DashboardDonut
        title="وضعیت موجودی کالاها"
        center-label="کالای فعال"
        :segments="stockHealthSegments"
        :loading="summaryPending"
      />
      <DashboardDonut
        title="تاریخ انقضا"
        center-label="کالا در فهرست"
        :segments="expirySegments"
        :loading="expiringGoodsPending"
      />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <UCard :ui="{ body: 'p-0' }">
        <div class="flex items-center gap-2 px-5 py-4 border-b border-gray-100 dark:border-gray-800">
          <UIcon
            name="i-heroicons-exclamation-triangle"
            class="w-4 h-4 text-brand-500 dark:text-brand-400"
          />
          <span class="text-sm font-medium text-gray-900 dark:text-white">
            کالاهای به نقطه سفارش رسیده
          </span>
        </div>
        <div class="px-5 py-5">
          <div class="relative">
            <Transition name="sk">
              <div v-if="lowStockPending" key="loading" class="space-y-3">
                <USkeleton v-for="i in 4" :key="i" class="h-14 w-full rounded-lg" />
              </div>

              <div
                v-else-if="!lowStock || lowStock.length === 0"
                key="empty"
                class="flex flex-col items-center py-10 gap-3"
              >
                <UIcon
                  name="i-heroicons-check-circle"
                  class="w-12 h-12 text-gray-300 dark:text-gray-600"
                />
                <p class="text-sm text-gray-500 dark:text-gray-400 text-center">
                  کالایی به نقطه سفارش نرسیده است
                </p>
              </div>

              <div v-else key="content" class="divide-y divide-gray-100 dark:divide-gray-800">
                <div
                  v-for="row in lowStock.slice(0, 6)"
                  :key="`${row.goodCode}-${row.warehouseName}`"
                  class="flex items-center justify-between gap-3 py-3"
                >
                  <div class="min-w-0">
                    <p class="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {{ row.nameFa }}
                    </p>
                    <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {{ row.warehouseName }}
                    </p>
                  </div>
                  <UBadge color="error" variant="soft" size="xs" class="flex-shrink-0">
                    {{ formatCount(row.available) }} / {{ formatCount(row.reorderPoint) }}
                  </UBadge>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </UCard>

      <UCard :ui="{ body: 'p-0' }">
        <div class="flex items-center gap-2 px-5 py-4 border-b border-gray-100 dark:border-gray-800">
          <UIcon
            name="i-heroicons-clock"
            class="w-4 h-4 text-brand-500 dark:text-brand-400"
          />
          <span class="text-sm font-medium text-gray-900 dark:text-white">
            کالاهای نزدیک به تاریخ انقضا
          </span>
        </div>
        <div class="px-5 py-5">
          <div class="relative">
            <Transition name="sk">
              <div v-if="expiringGoodsPending" key="loading" class="space-y-3">
                <USkeleton v-for="i in 4" :key="i" class="h-14 w-full rounded-lg" />
              </div>

              <div
                v-else-if="!expiringGoods || expiringGoods.length === 0"
                key="empty"
                class="flex flex-col items-center py-10 gap-3"
              >
                <UIcon
                  name="i-heroicons-check-circle"
                  class="w-12 h-12 text-gray-300 dark:text-gray-600"
                />
                <p class="text-sm text-gray-500 dark:text-gray-400 text-center">
                  کالایی نزدیک به تاریخ انقضا نیست
                </p>
              </div>

              <div v-else key="content" class="divide-y divide-gray-100 dark:divide-gray-800">
                <div
                  v-for="row in expiringGoods.slice(0, 6)"
                  :key="`${row.goodCode}-${row.batchNumber ?? 'no-batch'}`"
                  class="flex items-center justify-between gap-3 py-3"
                >
                  <div class="min-w-0">
                    <p class="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {{ row.nameFa }}
                    </p>
                    <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {{ formatJalali(row.expiryDate) || '—' }} · {{ formatCount(row.quantity) }} عدد
                    </p>
                  </div>
                  <UBadge :color="row.expired ? 'error' : 'warning'" variant="soft" size="xs" class="flex-shrink-0">
                    {{ row.expired ? 'منقضی شده' : 'نزدیک به انقضا' }}
                  </UBadge>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </UCard>
    </div>


    <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      <DashboardBarList
        v-if="popularSearches !== null"
        title="بیشترین جستجوها"
        caption="۷ روز اخیر"
        :items="searchBars(popularSearches)"
        :loading="popularSearchesPending"
      />
      <DashboardBarList
        v-if="topWishlist !== null"
        title="محبوب‌ترین در علاقه‌مندی‌ها"
        :items="wishlistBars"
        :loading="topWishlistPending"
      />
      <DashboardBarList
        v-if="topStockAlerts !== null"
        title="منتظر موجود شدن"
        caption="مشتریانی که «خبرم کن» زده‌اند"
        tone="warning"
        :items="stockAlertBars"
        :loading="topStockAlertsPending"
      />
    </div>
  </div>
</template>

<script setup>
import { useAdminDashboard } from '@/composables/useAdminDashboard'
import { useFormat } from '@/composables/useFormat'
import { formatJalali } from '@/utils/jalali.js'

const { summary, summaryPending, lowStock, lowStockPending, expiringGoods, expiringGoodsPending } =
  useAdminDashboard()

const { formatCount, formatPrice } = useFormat()
const { popularSearches, popularSearchesPending, topWishlist, topWishlistPending, topStockAlerts, topStockAlertsPending } = useDemandInsights()

const stockValueBars = computed(() => [
  { key: 'purchase', label: 'به قیمت خرید', value: Number(summary.value?.stockValueAtPurchasePrice ?? 0), display: formatPrice(summary.value?.stockValueAtPurchasePrice ?? 0) },
  { key: 'sale', label: 'به قیمت فروش', value: Number(summary.value?.stockValueAtSalePrice ?? 0), display: formatPrice(summary.value?.stockValueAtSalePrice ?? 0) },
])
const marginCaption = computed(() => {
  const margin = Number(summary.value?.stockValueAtSalePrice ?? 0) - Number(summary.value?.stockValueAtPurchasePrice ?? 0)
  return margin > 0 ? `سود بالقوه ${formatPrice(margin)}` : ''
})
const stockHealthSegments = computed(() => {
  const total = Number(summary.value?.totalGoods ?? 0)
  const low = Math.min(total, Number(summary.value?.lowStockCount ?? 0))
  return [
    { label: 'موجودی کافی', value: total - low, color: '#2c7a7b' },
    { label: 'به نقطه سفارش رسیده', value: low, color: '#B83A4B' },
  ]
})
const expirySegments = computed(() => {
  const rows = expiringGoods.value ?? []
  return [
    { label: 'نزدیک به انقضا', value: rows.filter((row) => !row.expired).length, color: '#ea580c' },
    { label: 'منقضی شده', value: rows.filter((row) => row.expired).length, color: '#B83A4B' },
  ]
})
const searchBars = (rows) => (rows ?? []).map((row) => ({ key: row.queryText, label: row.queryText, value: row.count, display: `${formatCount(row.count)} بار` }))
const wishlistBars = computed(() => (topWishlist.value ?? []).map((row) => ({ key: row.goodsId, label: row.goodsName, value: row.wishCount, display: `${formatCount(row.wishCount)} نفر` })))
const stockAlertBars = computed(() => (topStockAlerts.value ?? []).map((row) => ({ key: row.goodsId, label: row.goodsName, value: row.waitingCount, display: `${formatCount(row.waitingCount)} نفر` })))

const summaryStats = computed(() => [
  {
    key: 'totalUsers',
    label: 'تعداد کاربران',
    value: formatCount(summary.value?.totalUsers ?? 0),
    icon: 'i-heroicons-users',
    bg: 'bg-brand-50 dark:bg-brand-900/30',
    iconColor: 'text-brand-700 dark:text-brand-300',
  },
  {
    key: 'totalGoods',
    label: 'کالاهای فعال',
    value: formatCount(summary.value?.totalGoods ?? 0),
    icon: 'i-heroicons-cube',
    bg: 'bg-brand-50 dark:bg-brand-900/30',
    iconColor: 'text-brand-700 dark:text-brand-300',
  },
  {
    key: 'stockValueAtPurchasePrice',
    label: 'ارزش موجودی (خرید)',
    value: formatPrice(summary.value?.stockValueAtPurchasePrice ?? 0),
    icon: 'i-heroicons-banknotes',
    bg: 'bg-brand-50 dark:bg-brand-900/30',
    iconColor: 'text-brand-700 dark:text-brand-300',
  },
  {
    key: 'stockValueAtSalePrice',
    label: 'ارزش موجودی (فروش)',
    value: formatPrice(summary.value?.stockValueAtSalePrice ?? 0),
    icon: 'i-heroicons-banknotes',
    bg: 'bg-brand-50 dark:bg-brand-900/30',
    iconColor: 'text-brand-700 dark:text-brand-300',
  },
  {
    key: 'lowStockCount',
    label: 'به نقطه سفارش رسیده',
    value: formatCount(summary.value?.lowStockCount ?? 0),
    icon: 'i-heroicons-exclamation-triangle',
    bg: 'bg-error/10 dark:bg-error/20',
    iconColor: 'text-error dark:text-red-300',
  },
])
</script>
