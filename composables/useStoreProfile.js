// Store feature flags from the public `GET /api/store-profile` (StoreProfileDTO). Loaded once per app and shared.
// Until it loads (or if it fails) optional features read as OFF and ordering as ON, so nothing is blocked by a failed call.
export const useStoreProfile = () => {
  const profile = useState('store-profile', () => null)
  const loading = useState('store-profile-loading', () => false)
  const requestVersion = useState('store-profile-request-version', () => 0)
  const { $api } = useNuxtApp()

  const load = async (force = false) => {
    if (!force && (profile.value || loading.value)) return
    const version = ++requestVersion.value
    loading.value = true
    try {
      const response = await $api.storefront.getStoreProfile()
      if (version === requestVersion.value) profile.value = response.data.data ?? null
    } catch {
      if (version === requestVersion.value) profile.value = null
    } finally {
      if (version === requestVersion.value) loading.value = false
    }
  }

  // Fetches the latest profile after a store setting changes, keeping the previous value while loading.
  const refresh = async () => {
    await load(true)
  }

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
