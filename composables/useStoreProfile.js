// Store feature flags from the public `GET /api/store-profile` (StoreProfileDTO). Loaded once per app and shared.
// Until it loads (or if it fails) optional features read as OFF and ordering as ON, so nothing is blocked by a failed call.
export const useStoreProfile = () => {
  const profile = useState('store-profile', () => null)
  const loading = useState('store-profile-loading', () => false)

  const fetchProfile = async () => {
    loading.value = true
    const { $api } = useNuxtApp()
    profile.value = await $api.storefront.getStoreProfile().then(
      (response) => response.data.data ?? null,
      () => profile.value
    )
    loading.value = false
  }

  const load = async () => {
    if (profile.value || loading.value) return
    await fetchProfile()
  }

  const refresh = () => fetchProfile()

  if (import.meta.client) load()

  const flag = (name) => Boolean(profile.value?.[name])

  return {
    profile,
    load,
    refresh,
    orderingEnabled: computed(() => profile.value?.orderingEnabled !== false),
    orderingClosedMessage: computed(() => profile.value?.orderingClosedMessage || ''),
    wishlistEnabled: computed(() => flag('wishlistEnabled')),
    walletEnabled: computed(() => flag('walletEnabled')),
    stockAlertsEnabled: computed(() => flag('stockAlertsEnabled')),
    goodsQuestionsEnabled: computed(() => flag('goodsQuestionsEnabled')),
    prescriptionEnabled: computed(() => flag('prescriptionEnabled')),
    expiryRequired: computed(() => flag('expiryRequired')),
    variantsEnabled: computed(() => flag('variantsEnabled')),
  }
}
