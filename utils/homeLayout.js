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
    categoryIds: Array.isArray(saved?.categoryIds)
      ? [...new Set(saved.categoryIds.filter((id) => typeof id === 'string' && /^\d+$/.test(id)))]
      : null,
  }
}
