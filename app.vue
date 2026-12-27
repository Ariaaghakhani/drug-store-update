<template>
  <div class="font-dana" dir="rtl">
    <UApp
      :toaster="{ position: 'top-center', duration: 3000 }"
      :ui="{ toast: { slots: { title: 'text-right' } } }"
      :locale="faLocale"
    >
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
      <ClientOnly>
        <TermsPendingDialog />
      </ClientOnly>
    </UApp>
  </div>
</template>

<script setup>
const faLocale = defineLocale({
  name: 'Persian',
  code: 'fa',
  dir: 'rtl',
  messages: {},
})
const route = useRoute()
const requestUrl = useRequestURL()
const siteUrl = useRuntimeConfig().public.SITE_URL
const siteHost = siteUrl ? new URL(siteUrl).hostname.replace(/^www\./, '') : ''
const origin = siteHost && requestUrl.hostname.replace(/^www\./, '') === siteHost
  ? new URL(siteUrl).origin
  : requestUrl.origin
const canonical = computed(() => origin + route.path)
const shareImage = origin + '/seo/pwa-512x512.png'
const title = 'کپسول | داروخانه آنلاین'
const description = 'دارو و محصولات بهداشتی را در داروخانه آنلاین کپسول جست‌وجو کنید و سفارش دهید.'

useHead(() => ({ link: [{ rel: 'canonical', href: canonical.value }] }))
useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: shareImage,
  ogImageAlt: 'نشان داروخانه کپسول',
  ogUrl: () => canonical.value,
  ogType: 'website',
  ogLocale: 'fa_IR',
  twitterCard: 'summary',
  twitterImage: shareImage,
})
// TODO: REMOVE BEFORE PRODUCTION - Suppressing router warnings
if (import.meta.dev) {
  const warn = console.warn
  console.warn = (...args) =>
    args[0]?.includes?.('No match found') ? null : warn(...args)
}
</script>

<style>
.layout-enter-active,
.layout-leave-active {
  transition: opacity 0.3s;
}
.layout-enter-from,
.layout-leave-to {
  opacity: 0;
}
</style>
