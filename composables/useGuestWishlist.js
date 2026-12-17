const pendingSyncs = new WeakMap()

export function useGuestWishlist() {
  const app = useNuxtApp()
  const tenant = useRuntimeConfig().public.TENANT_ID || 'default'
  const storageKey = `wishlist:guest:${tenant}`
  const items = useState(storageKey, () => [])
  const loaded = useState(`${storageKey}:loaded`, () => false)
  const accountRevision = useState(`${storageKey}:account-revision`, () => 0)
  const loggedIn = computed(() => Boolean(app.$auth.loggedIn))

  function read() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || '[]')
      items.value = Array.isArray(value) ? value.filter((item) => Number.isSafeInteger(item?.goodsId)) : []
    } catch {
      items.value = []
    }
  }

  function load() {
    if (!import.meta.client || loaded.value) return
    read()
    loaded.value = true
    window.addEventListener('storage', (event) => {
      if (event.key === storageKey || event.key === null) read()
    })
  }

  function persist(nextItems) {
    items.value = nextItems
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextItems))
    } catch {
      // Keep the list available for this session when browser storage is unavailable.
    }
  }

  function add(item) {
    load()
    persist([...items.value.filter((saved) => saved.goodsId !== item.goodsId), item])
  }

  function remove(goodsId) {
    load()
    persist(items.value.filter((item) => item.goodsId !== goodsId))
  }

  function notifyAccountChange() {
    accountRevision.value++
  }

  async function merge() {
    if (!import.meta.client || !loggedIn.value) return
    load()
    if (pendingSyncs.has(app)) return pendingSyncs.get(app)
    if (!items.value.length) return
    const sync = (async () => {
      for (const { goodsId } of [...items.value]) {
        if (!loggedIn.value) break
        try {
          await app.$api.storefront.addToWishlist(goodsId)
          remove(goodsId)
          notifyAccountChange()
        } catch {
          // Keep failed items for a later retry.
        }
      }
    })()
    pendingSyncs.set(app, sync)
    try {
      await sync
    } finally {
      pendingSyncs.delete(app)
    }
  }

  return { items, loggedIn, load, add, remove, merge, accountRevision, notifyAccountChange }
}
