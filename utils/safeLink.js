export function safeLinkUrl(value) {
  const url = String(value ?? '').trim()
  if (/^\/(?![\\/])/.test(url)) return url
  try {
    const parsed = new URL(url)
    return ['https:', 'http:'].includes(parsed.protocol) ? parsed.href : ''
  } catch {
    return ''
  }
}
