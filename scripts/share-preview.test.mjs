import assert from 'node:assert/strict'
import test from 'node:test'

// Run against a local Nuxt server: node --test scripts/share-preview.test.mjs
const base = new URL(process.env.TEST_ORIGIN || 'http://localhost:3000')
for (const agent of ['WhatsApp/2.0', 'TelegramBot (like TwitterBot)', 'facebookexternalhit/1.1']) {
  test('SSR storefront preview for ' + agent, async () => {
    const headers = { 'user-agent': agent }
    const redirect = await fetch(new URL('/svg', base), { headers, redirect: 'manual' })
    assert.equal(redirect.status, 301)
    assert.equal(new URL(redirect.headers.get('location'), base).href, new URL('/', base).href)

    const page = await fetch(new URL('/?shared=1', base), { headers })
    assert.equal(page.status, 200)
    const head = (await page.text()).split('</head>')[0]
    const tags = head.match(/<(?:link|meta)\b[^>]*>/gi) || []
    function value(selector, attribute) {
      const matches = tags.filter(tag => tag.includes(selector))
      assert.equal(matches.length, 1, selector)
      return matches[0].match(new RegExp(attribute + '="([^"]+)"'))?.[1]
    }
    const canonical = new URL('/', base).href
    assert.equal(value('rel="canonical"', 'href'), canonical)
    assert.equal(value('property="og:url"', 'content'), canonical)
    assert.match(value('property="og:title"', 'content'), /کپسول/)
    assert.match(value('property="og:description"', 'content'), /دارو/)
    const image = value('property="og:image"', 'content')
    assert.equal(image, new URL('/seo/pwa-512x512.png', base).href)
    const asset = await fetch(image, { headers })
    assert.equal(asset.status, 200)
    assert.match(asset.headers.get('content-type'), /image\/png/)
  })
}
