export const HEADER_MENU_KEY = 'storefront.header.menu'
export const MENU_SOURCES = [
  { label: 'دسته‌بندی محصولات', value: 'PRODUCT' },
  { label: 'دسته‌بندی مقالات', value: 'BLOG' },
  { label: 'حوزه دسته‌بندی دلخواه', value: 'CATEGORY_SCOPE' },
  { label: 'صفحه سایت', value: 'PAGE' },
  { label: 'لینک دلخواه', value: 'LINK' },
]
export const MENU_PAGES = [
  { label: 'صفحه اصلی', value: '/' },
  { label: 'همه محصولات', value: '/medications' },
  { label: 'مقالات', value: '/blog' },
  { label: 'برندها', value: '/brands' },
  { label: 'درباره ما', value: '/about' },
  { label: 'تماس با ما', value: '/contact' },
]
const defaults = [
  { title: 'محصولات', source: 'PRODUCT', target: '', enabled: true },
  { title: 'مجله سلامت', source: 'BLOG', target: '', enabled: true },
  { title: 'درباره ما', source: 'PAGE', target: '/about', enabled: true },
]

export function readHeaderMenu(value) {
  let parsed
  try { parsed = JSON.parse(value) } catch { parsed = null }
  return (Array.isArray(parsed) ? parsed : defaults).filter((item) => item && typeof item === 'object').map((item) => ({
    title: item.source === 'BLOG' && ['سلامت و تندرستی', 'سلامتی و تندرستی'].includes(item.title) ? 'مجله سلامت' : (typeof item.title === 'string' ? item.title : ''),
    source: MENU_SOURCES.some(({ value }) => value === item.source) ? item.source : 'PAGE',
    target: typeof item.target === 'string' ? item.target : '',
    ...(item.source === 'CATEGORY_SCOPE' ? { scope: typeof item.scope === 'string' ? item.scope : '' } : {}),
    enabled: item.enabled !== false,
  }))
}

export function menuItemTarget(item) {
  if (item.source === 'PRODUCT') return '/medications'
  if (item.source === 'BLOG') return '/blog'
  if (item.source === 'CATEGORY_SCOPE') {
    if (!item.scope || item.scope.length > 50 || /[\s/\\]/.test(item.scope)) return null
    if (item.scope === 'PRODUCT') return '/medications'
    if (item.scope === 'BLOG') return '/blog'
    return `/categories/${encodeURIComponent(item.scope)}`
  }
  if (item.source === 'PAGE') return MENU_PAGES.some(({ value }) => value === item.target) ? item.target : null
  const target = item.target.trim()
  if (/^\/(?![/\\])[^\\\s]*$/.test(target) || target === '/') return target
  try {
    const url = new URL(target)
    return ['http:', 'https:'].includes(url.protocol) && url.hostname ? url.href : null
  } catch { return null }
}

export function validateHeaderMenu(value) {
  const items = readHeaderMenu(value)
  for (const [index, item] of items.entries()) {
    if (!item.title.trim()) return `عنوان منوی ${index + 1} را وارد کنید.`
    if (!menuItemTarget(item)) return `مقصد منوی «${item.title}» معتبر نیست.`
  }
  return ''
}

export function visibleCategoryTree(categories) {
  return categories.flatMap((category) => {
    const children = visibleCategoryTree(category.children ?? [])
    return category.showInMenu === false ? children : [{ ...category, children }]
  })
}

export function categoryScopeLabel(scope) {
  if (scope.name === 'PRODUCT') return 'محصولات'
  if (scope.name === 'BLOG') return 'مقالات'
  return scope.description || scope.name
}

export function menuItemScope(item) {
  if (item.source === 'PRODUCT' || item.source === 'BLOG') return item.source
  if (item.source === 'CATEGORY_SCOPE') return item.scope || null
  return null
}