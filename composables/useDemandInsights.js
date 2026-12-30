export const useDemandInsights = () => {
  const { $api } = useNuxtApp()

  const load = (key, request) => useAsyncData(
    key,
    async () => {
      try {
        return (await request()).data.data ?? []
      } catch {
        return null
      }
    },
    { server: false }
  )

  const { data: popularSearches, pending: popularSearchesPending } = load(
    'dashboard-demand-popular-searches',
    () => $api.catalogAdmin.popularSearches({ params: { days: 7, limit: 6 } })
  )
  const { data: zeroResultSearches, pending: zeroResultSearchesPending } = load(
    'dashboard-demand-zero-result-searches',
    () => $api.catalogAdmin.zeroResultSearches({ params: { days: 7, limit: 6 } })
  )
  const { data: topWishlist, pending: topWishlistPending } = load(
    'dashboard-demand-top-wishlist',
    () => $api.catalogAdmin.topWishlist({ params: { size: 6 } })
  )
  const { data: topStockAlerts, pending: topStockAlertsPending } = load(
    'dashboard-demand-top-stock-alerts',
    () => $api.catalogAdmin.topStockAlerts({ params: { size: 6 } })
  )

  return {
    popularSearches,
    popularSearchesPending,
    zeroResultSearches,
    zeroResultSearchesPending,
    topWishlist,
    topWishlistPending,
    topStockAlerts,
    topStockAlertsPending,
  }
}
