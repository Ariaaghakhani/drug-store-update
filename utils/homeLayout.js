export const HOME_LAYOUT_KEY = 'storefront.home.layout'

export const HOME_SECTION_LABELS = {
  CATEGORIES: 'دسته‌بندی محصولات',
  BRANDS: 'برندهای محبوب',
  TIMED_OFFER: 'پیشنهاد شگفت‌انگیز',
  MOST_DISCOUNTED: 'پرتخفیف‌ها',
  SPECIAL: 'پیشنهاد ویژه',
  BEST_SELLING: 'پرفروش‌ترین‌ها',
  NEWEST: 'جدیدترین‌ها',
  POPULAR: 'محبوب‌ترین‌ها',
  MOST_VIEWED: 'پربازدیدترین‌ها',
  NEAR_EXPIRY: 'زودمصرف‌ها',
}

const defaultSectionOrder = [
  'CATEGORIES', 'BRANDS', 'MOST_DISCOUNTED', 'SPECIAL', 'NEAR_EXPIRY', 'NEWEST',
  'TIMED_OFFER', 'BEST_SELLING', 'POPULAR', 'MOST_VIEWED',
]

export const HOME_PRODUCT_SECTION_KEYS = defaultSectionOrder.filter((key) => key !== 'CATEGORIES' && key !== 'BRANDS')
export const HOME_DISPLAY_MODES = {
  COMPACT: 'COMPACT',
  SHOWCASE: 'SHOWCASE',
}
const defaultDisplayMode = (key) => ['NEWEST', 'NEAR_EXPIRY'].includes(key) ? HOME_DISPLAY_MODES.COMPACT : HOME_DISPLAY_MODES.SHOWCASE

export function readHomeLayout(value) {
  let saved
  try {
    saved = JSON.parse(value)
  } catch {
    saved = null
  }
  const defaults = defaultSectionOrder
  const sectionOrder = Array.isArray(saved?.sectionOrder) ? saved.sectionOrder : []
  return {
    sectionOrder: [...new Set([...sectionOrder.filter((key) => defaults.includes(key)), ...defaults])],
    hiddenSections: Array.isArray(saved?.hiddenSections)
      ? [...new Set(saved.hiddenSections.filter((key) => defaults.includes(key)))]
      : [],
    featuredGoodsIds: Object.fromEntries(['SPECIAL', 'POPULAR', 'MOST_VIEWED'].map((key) => [key,
      Array.isArray(saved?.featuredGoodsIds?.[key])
        ? [...new Set(saved.featuredGoodsIds[key].filter((id) => typeof id === 'string' && /^\d+$/.test(id)))]
        : null,
    ])),
    brandIds: Array.isArray(saved?.brandIds)
      ? [...new Set(saved.brandIds.filter((id) => typeof id === 'string' && /^\d+$/.test(id)))]
      : null,
    categoryIds: Array.isArray(saved?.categoryIds)
      ? [...new Set(saved.categoryIds.filter((id) => typeof id === 'string' && /^\d+$/.test(id)))]
      : null,
    displayModes: Object.fromEntries(HOME_PRODUCT_SECTION_KEYS.map((key) => [
      key,
      Object.values(HOME_DISPLAY_MODES).includes(saved?.displayModes?.[key]) ? saved.displayModes[key] : defaultDisplayMode(key),
    ])),
    largeFirstCards: Object.fromEntries(HOME_PRODUCT_SECTION_KEYS.map((key) => [
      key,
      typeof saved?.largeFirstCards?.[key] === 'boolean' ? saved.largeFirstCards[key] : key === 'SPECIAL',
    ])),
    visibleRows: Object.fromEntries(HOME_PRODUCT_SECTION_KEYS.map((key) => [
      key,
      Number.isSafeInteger(saved?.visibleRows?.[key]) && saved.visibleRows[key] >= 1
        ? saved.visibleRows[key]
        : 2,
    ])),
  }
}
