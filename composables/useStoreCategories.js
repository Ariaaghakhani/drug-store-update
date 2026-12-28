// The store's product category tree (GET api/categories/tree?scope=PRODUCT), shared app-wide via useState.
//
// Public on BACK since #470 (2026-11-04). A 401/403 is still not an error, just defensive: `status` becomes
// 'unavailable' and the category UI hides itself.
//   status: 'idle' | 'loading' | 'ready' | 'unavailable' (no access or nothing to show) | 'failed' (network/server error)
export const useStoreCategories = () => {
  const tree = useState('store-categories', () => [])
  const status = useState('store-categories-status', () => 'idle')
  const requestVersion = useState('store-categories-request-version', () => 0)
  const { $api } = useNuxtApp()

  const load = async (force = false) => {
    if (!force && ['loading', 'ready', 'unavailable'].includes(status.value)) return
    const version = ++requestVersion.value
    status.value = 'loading'
    try {
      const response = await $api.storefront.getCategoryTree()
      if (version !== requestVersion.value) return
      tree.value = response.data.data ?? []
      status.value = tree.value.length > 0 ? 'ready' : 'unavailable'
    } catch (error) {
      if (version !== requestVersion.value) return
      tree.value = []
      status.value = [401, 403].includes(error?.response?.status) ? 'unavailable' : 'failed'
    }
  }

  if (import.meta.client) load()

  // id → category, for showing the selected one's name
  const byId = computed(() => {
    const map = new Map()
    const walk = (nodes) =>
      nodes.forEach((node) => {
        map.set(node.id, node)
        walk(node.children ?? [])
      })
    walk(tree.value)
    return map
  })

  return {
    tree,
    status,
    byId,
    load,
    available: computed(() => status.value === 'ready'),
  }
}
