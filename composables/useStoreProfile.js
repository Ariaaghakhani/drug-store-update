// Store feature flags from the public `GET /api/store-profile` (StoreProfileDTO). Loaded once per app and shared.
// Until it loads (or if it fails) optional features read as OFF and ordering as ON, so nothing is blocked by a failed call.
export const useStoreProfile = () => {
  const profile = useState('store-profile', () => null)
  const loading = useState('store-profile-loading', () => false)
  const requestVersion = useState('store-profile-request-version', () => 0)
  const nuxtApp = useNuxtApp()

  // Only the latest request may write, so a slow older response can't replace a newer one.
  const load = async (force = false) => {
    if (!force && (profile.value || loading.value)) return
    const version = ++requestVersion.value
    loading.value = true
    const next = await nuxtApp.$api.storefront.getStoreProfile().then(
      (response) => response.data.data ?? null,
      () => profile.value
    )
    if (version !== requestVersion.value) return
    profile.value = next
    loading.value = false
  }

  // Fetches again after a store setting changes; the previous value stays while loading and if the call fails.
  const refresh = () => load(true)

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
