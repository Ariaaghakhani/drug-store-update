import { HOME_LAYOUT_KEY, readHomeLayout } from '@/utils/homeLayout'

export const HOME_PRODUCT_SELECTIONS = [
  { key: 'SPECIAL', label: 'پیشنهاد ویژه' },
  { key: 'POPULAR', label: 'محبوب‌ترین‌ها' },
  { key: 'MOST_VIEWED', label: 'پربازدیدترین‌ها' },
]

export function useHomeProductSelection() {
  const app = useNuxtApp()
  const { refresh } = useStoreProfile()
  const setting = ref(null)
  async function load() {
    try {
      const response = await app.$api.storeSettings.listSettings()
      setting.value = (response.data.data ?? []).find((row) => row.key === HOME_LAYOUT_KEY && row.editable) ?? null
      return setting.value ? readHomeLayout(setting.value.value).featuredGoodsIds : null
    } catch { setting.value = null; return null }
  }
  async function save(goodsId, choices) {
    if (!setting.value) return false
    const response = await app.$api.storeSettings.listSettings()
    const latest = (response.data.data ?? []).find((row) => row.key === HOME_LAYOUT_KEY && row.editable)
    if (!latest) return false
    const layout = readHomeLayout(latest.value)
    const id = String(goodsId)
    const featuredGoodsIds = { ...layout.featuredGoodsIds }
    for (const { key } of HOME_PRODUCT_SELECTIONS) {
      const ids = featuredGoodsIds[key]
      if (choices[key]) featuredGoodsIds[key] = [...new Set([...(ids ?? []), id])]
      else if (ids !== null) featuredGoodsIds[key] = ids.filter((value) => value !== id)
    }
    const saved = await app.$api.storeSettings.updateSetting({ data: { key: HOME_LAYOUT_KEY, value: JSON.stringify({ ...layout, featuredGoodsIds }) } })
    setting.value = saved.data.data
    await refresh()
    return true
  }
  return { setting, load, save }
}
