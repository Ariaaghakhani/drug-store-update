const isoDate = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

const periodDates = (period) => {
  const end = new Date()
  const start = new Date(end)
  start.setHours(0, 0, 0, 0)
  if (period === 'week') {
    start.setDate(start.getDate() - ((start.getDay() + 1) % 7))
  } else if (period === 'month') {
    const calendar = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', month: 'numeric', numberingSystem: 'latn' })
    const monthKey = (date) => calendar.format(date)
    const currentMonth = monthKey(start)
    for (let day = 0; day < 31; day++) {
      const previous = new Date(start)
      previous.setDate(previous.getDate() - 1)
      if (monthKey(previous) !== currentMonth) break
      start.setTime(previous.getTime())
    }
  }
  return { startDate: isoDate(start), endDate: isoDate(end) }
}

export const useOwnerDashboard = (period) => {
  const { $api } = useNuxtApp()
  const dates = computed(() => period.value === 'all' ? null : periodDates(period.value))

  const { data: userActivityChart, pending: userActivityChartPending, error: userActivityChartError, refresh: refreshUserActivityChart } = useAsyncData(
    'owner-dashboard-user-activity-chart',
    async () => (await $api.analytics.getUserActivityChart()).data.data
  )

  const { data: categoryChart, pending: categoryChartPending, error: categoryChartError, refresh: refreshCategoryChart } = useAsyncData(
    'owner-dashboard-category-chart',
    async () => (await $api.analytics.getCategoryChart()).data.data
  )

  // The backend revenue summary is always the current Jalali month.
  const { data: revenueSummary, pending: revenueSummaryPending } = useAsyncData(
    'owner-dashboard-revenue-summary',
    async () => (await $api.analytics.getRevenueSummary()).data.data
  )

  const { data: salesTrendChart, pending: salesTrendChartPending } = useAsyncData(
    'owner-dashboard-sales-trend-chart',
    async () => dates.value ? (await $api.analytics.getSalesTrendChart({ data: dates.value })).data.data : { labels: [], values: [], orderCounts: [] },
    { watch: [dates] }
  )

  const { data: topProducts, pending: topProductsPending } = useAsyncData(
    'owner-dashboard-top-products',
    async () => (await $api.analytics.getTopProducts({ data: { ...(dates.value ?? {}), limit: 1 } })).data.data,
    { watch: [dates] }
  )

  const { data: staffActivity, pending: staffActivityPending } = useAsyncData(
    'owner-dashboard-staff-activity',
    async () => (await $api.analytics.getStaffActivity(dates.value ? { data: dates.value } : undefined)).data.data,
    { watch: [dates] }
  )

  return {
    userActivityChart,
    userActivityChartPending,
    userActivityChartError,
    refreshUserActivityChart,
    categoryChart,
    categoryChartPending,
    categoryChartError,
    refreshCategoryChart,
    revenueSummary,
    revenueSummaryPending,
    salesTrendChart,
    salesTrendChartPending,
    topProducts,
    topProductsPending,
    staffActivity,
    staffActivityPending,
  }
}
