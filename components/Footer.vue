<template>
  <footer
    dir="rtl" class="mx-auto mt-6 mb-4 w-[calc(100%_-_1rem)] max-w-[82rem] rounded-3xl border border-brand-200 bg-brand-50 py-7 text-slate-700 transition-colors sm:w-[calc(100%_-_2rem)] lg:mb-6 lg:py-9 dark:border-brand-900 dark:bg-slate-950 dark:text-slate-300"
  >
    <div class="max-w-7xl mx-auto px-4 lg:px-8">
      <ClientOnly>
      <div class="relative mb-7 flex min-h-[11rem] flex-wrap items-center justify-between gap-6 overflow-hidden rounded-2xl border border-brand-200 bg-gradient-to-l from-brand-200 to-brand-50 px-4 py-2 dark:border-brand-800 dark:bg-brand-900 dark:bg-none sm:flex-nowrap sm:px-7">
        <div class="relative z-10 text-right">
          <h2 class="text-2xl font-black text-brand-900 dark:text-brand-100 sm:text-3xl">نیاز به مشاوره دارید؟</h2>
          <p class="mt-2 text-sm font-medium text-brand-900 dark:text-brand-100">با داروساز یا پشتیبانی ما صحبت کنید</p>
        </div>
        <div class="flex items-center gap-2 sm:gap-6">
          <div class="relative hidden h-40 w-64 shrink-0 sm:block" aria-hidden="true">
            <div class="absolute top-1/2 left-1/2 size-[11.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-600/25 dark:border-white/15"></div>
            <div class="absolute top-1/2 left-1/2 size-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-600/35 dark:border-white/20"></div>
            <svg viewBox="0 0 260 160" class="relative size-full overflow-visible">
              <defs>
                <linearGradient id="footer-pill-white" x1="0" x2="1" y1="0" y2="0"><stop stop-color="#fff" /><stop offset="1" stop-color="#d5eeea" /></linearGradient>
                <linearGradient id="footer-pill-teal" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#6fe0d5" /><stop offset="1" stop-color="#2fb5a8" /></linearGradient>
                <linearGradient id="footer-pill-shine" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fff" stop-opacity=".45" /><stop offset=".5" stop-color="#fff" stop-opacity="0" /></linearGradient>
                <clipPath id="footer-support-pill"><rect x="30" y="42" width="180" height="76" rx="38" /></clipPath>
                <filter id="footer-pill-shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="9" stdDeviation="7" flood-color="#0e3b36" flood-opacity=".28" /></filter>
              </defs>
              <g filter="url(#footer-pill-shadow)">
                <g transform="rotate(-32 120 80)">
                  <g clip-path="url(#footer-support-pill)">
                    <rect x="30" y="42" width="180" height="76" fill="url(#footer-pill-white)" />
                    <rect x="120" y="42" width="90" height="76" fill="url(#footer-pill-teal)" />
                    <rect x="30" y="42" width="180" height="76" fill="url(#footer-pill-shine)" />
                  </g>
                  <rect x="30" y="42" width="180" height="76" rx="38" fill="none" stroke="#0f766e" stroke-opacity=".22" />
                </g>
                <g transform="rotate(24 40 120)"><rect x="6" y="104" width="68" height="28" rx="14" fill="#2fb5a8" /><rect x="40" y="104" width="34" height="28" rx="14" fill="#bfeee8" /><rect x="6" y="104" width="68" height="28" rx="14" fill="none" stroke="#0f766e" stroke-opacity=".25" /></g>
                <g transform="rotate(18 214 34)"><rect x="178" y="16" width="72" height="30" rx="15" fill="#a6ebe2" /><rect x="214" y="16" width="36" height="30" rx="15" fill="#fff" /><rect x="178" y="16" width="72" height="30" rx="15" fill="none" stroke="#0f766e" stroke-opacity=".25" /></g>
              </g>
            </svg>
          </div>
          <div class="relative z-10 flex w-full min-w-52 flex-col gap-3 sm:w-60">
            <NuxtLink to="/contact" class="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-brand-400 px-5 text-sm font-bold text-brand-950 transition-colors hover:bg-brand-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"><UIcon name="i-heroicons-chat-bubble-left-right" class="size-5" aria-hidden="true" />ارسال پیام</NuxtLink>
            <a v-if="contactPhone" :href="phoneHref" class="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full border border-brand-700/50 px-4 text-sm font-bold text-brand-900 transition-colors hover:bg-brand-100/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 dark:border-brand-300/50 dark:text-brand-100 dark:hover:bg-brand-800/40"><UIcon name="i-heroicons-phone" class="size-5" aria-hidden="true" /><bdi dir="ltr">{{ contactPhone }}</bdi></a>
          </div>
        </div>
      </div>
      </ClientOnly>
      <!-- Footer Top -->
      <div
        class="mb-5 grid grid-cols-1 items-start gap-6 border-b border-brand-200 pb-6 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.75fr_0.75fr_1.35fr] lg:gap-8 dark:border-brand-900"
      >
        <!-- Brand Section -->
        <div class="sm:col-span-2 lg:col-span-1">
          <NuxtLink to="/" aria-label="صفحه اصلی" class="inline-flex mb-4 rounded-lg">
            <img v-if="logoUrl" :src="logoUrl" alt="لوگوی فروشگاه" class="h-12 max-w-36 rounded-lg bg-white object-contain p-1.5" />
            <BrandLogo v-else />
          </NuxtLink>
          <p class="mb-5 max-w-sm text-sm leading-7">
            داروخانه آنلاین قابل اعتماد شما که راه‌حل‌های سلامت و تندرستی را با
            فناوری پیشرفته و مراقبت شخصی‌سازی شده ارائه می‌دهد.
          </p>
          <nav aria-label="شبکه‌های اجتماعی" class="flex flex-wrap gap-2">
            <div v-for="social in socialLinks" :key="social.key" class="relative">
              <component
                :is="social.url ? 'a' : 'button'"
                :href="social.url || undefined"
                :type="social.url ? undefined : 'button'"
                :aria-disabled="social.url ? undefined : true"
                :aria-label="social.accessibleLabel"
                :target="social.url ? '_blank' : undefined"
                :rel="social.url ? 'noopener noreferrer' : undefined"
                class="peer grid size-10 place-items-center rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-teal-300"
                :class="social.url
                  ? 'border-brand-200 bg-brand-100/60 text-brand-800 hover:border-brand-500 hover:bg-brand-200 dark:border-brand-800 dark:bg-brand-900/40 dark:text-brand-300 dark:hover:bg-brand-800'
                  : 'cursor-default border-brand-200/70 bg-brand-100/40 text-brand-700/80 dark:border-brand-900 dark:bg-brand-900/25 dark:text-brand-300/70'"
              >
                <svg viewBox="0 0 24 24" class="size-5 fill-current" aria-hidden="true">
                  <path :d="social.icon" />
                </svg>
              </component>
              <span
                aria-hidden="true"
                class="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden w-max max-w-36 -translate-x-1/2 rounded-lg bg-teal-950 px-3 py-1.5 text-center text-xs font-medium text-white shadow-lg after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-x-4 after:border-t-4 after:border-x-transparent after:border-t-teal-950 peer-hover:block peer-focus-visible:block"
              >
                {{ social.accessibleLabel }}
              </span>
            </div>
          </nav>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="mb-4 text-base font-bold text-slate-950 dark:text-white">دسترسی سریع</h3>
          <ul class="space-y-3">
            <li>
              <NuxtLink
                to="/upload"
                class="inline-block text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
              >
                بارگذاری نسخه
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/search"
                class="inline-block text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
              >
                جستجوی دارو
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/products"
                class="inline-block text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
              >
                محصولات سلامت
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/blog"
                class="inline-block text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
              >
                وبلاگ سلامتی
              </NuxtLink>
            </li>
            <li>
              <button type="button" @click="chatStore.openChat()"
                class="inline-block text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
              >دستیار هوشمند</button>
            </li>
          </ul>
        </div>

        <!-- Support -->
        <div>
          <h3 class="mb-4 text-base font-bold text-slate-950 dark:text-white">پشتیبانی</h3>
          <ul class="space-y-3">
            <li>
              <NuxtLink
                to="/help"
                class="inline-block text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
              >
                مرکز راهنمایی
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/contact"
                class="inline-block text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
              >
                تماس با داروساز
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/track-order"
                class="inline-block text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
              >
                پیگیری سفارش
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/returns"
                class="inline-block text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
              >
                بازگشت کالا
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/privacy"
                class="inline-block text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
              >
                حریم خصوصی
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="min-w-0 rounded-2xl border border-brand-200 bg-brand-100/40 p-4 sm:p-5 dark:border-brand-800 dark:bg-brand-900/25">
          <h3 class="mb-4 text-base font-bold text-slate-950 dark:text-white">تماس با ما</h3>
          <ul v-if="contactPhone || contactEmail || address || location || workingHours" class="space-y-3 text-sm leading-6">
            <li v-if="contactPhone" class="flex items-start gap-3">
              <UIcon name="i-heroicons-phone" class="size-5 shrink-0 text-brand-800 dark:text-brand-300" aria-hidden="true" />
              <a :href="`tel:${contactPhone.replace(/[^+0-9]/g, '')}`" dir="ltr" class="hover:text-brand-800 dark:hover:text-brand-300">
                {{ contactPhone }}
              </a>
            </li>
            <li v-if="contactEmail" class="flex min-w-0 items-start gap-3">
              <UIcon name="i-heroicons-envelope" class="size-5 shrink-0 text-brand-800 dark:text-brand-300" aria-hidden="true" />
              <a :href="`mailto:${contactEmail}`" dir="ltr" class="break-all hover:text-brand-800 dark:hover:text-brand-300">
                {{ contactEmail }}
              </a>
            </li>
            <li v-if="address || location" class="flex items-start gap-3">
              <UIcon name="i-heroicons-map-pin" class="size-5 shrink-0 text-brand-800 dark:text-brand-300" aria-hidden="true" />
              <div class="min-w-0 space-y-1">
                <p v-if="address" class="whitespace-pre-line break-words">{{ address }}</p>
                <NuxtLink v-if="location" to="/contact#store-location" class="font-medium text-brand-800 hover:underline dark:text-brand-300">
                  نقشه و مسیریابی
                </NuxtLink>
              </div>
            </li>
            <li v-if="workingHours" class="flex items-start gap-3">
              <UIcon name="i-heroicons-clock" class="size-5 shrink-0 text-brand-800 dark:text-brand-300" aria-hidden="true" />
              <span class="whitespace-pre-line break-words">{{ workingHours }}</span>
            </li>
          </ul>
          <NuxtLink v-else to="/contact" class="text-sm font-medium text-brand-800 hover:underline dark:text-brand-300">
            راه‌های ارتباطی
          </NuxtLink>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div
        class="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-right"
      >
        <p class="text-sm text-slate-600 dark:text-slate-400">
          © {{ copyrightYear }}<template v-if="profile?.storeName"> {{ profile.storeName }}.</template> تمام حقوق محفوظ است.
          <template v-if="profile?.pharmacyLicenseNumber">
            · شماره پروانه داروخانه: <bdi>{{ profile.pharmacyLicenseNumber }}</bdi>
          </template>
        </p>
        <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <NuxtLink
            to="/terms"
            class="text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
          >
            شرایط استفاده
          </NuxtLink>
          <span class="text-brand-400 dark:text-brand-700" aria-hidden="true">•</span>
          <NuxtLink
            to="/privacy"
            class="text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
          >
            حریم خصوصی
          </NuxtLink>
          <span class="text-brand-400 dark:text-brand-700" aria-hidden="true">•</span>
          <NuxtLink
            to="/accessibility"
            class="text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
          >
            دسترسی‌پذیری
          </NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useChatStore } from '~/stores/chat'
const chatStore = useChatStore()
import { mdiInstagram, mdiSend, mdiWhatsapp } from '@mdi/js'

const { $api } = useNuxtApp()
const { profile } = useStoreProfile()
const copyrightYear = useState('footer-copyright-year', () => new Intl.DateTimeFormat('fa-IR', {
  calendar: 'persian',
  timeZone: 'Asia/Tehran',
  year: 'numeric',
}).format(new Date()))
const { data: about } = useAsyncData(
  'footer-store-contact',
  async () => (await $api.storefront.getAboutUs()).data.data ?? null,
  { server: false }
)
function webLink(value) {
  try {
    const url = new URL(value?.trim())
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}

const logoUrl = computed(() => {
  const value = about.value?.logoUrl?.trim()
  return /^\/(?![\\/])/.test(value || '') ? value : webLink(value)
})
const socialLinks = computed(() => [
  { key: 'instagram', label: 'اینستاگرام', icon: mdiInstagram },
  { key: 'telegram', label: 'تلگرام', icon: mdiSend },
  { key: 'whatsapp', label: 'واتس‌اپ', icon: mdiWhatsapp },
].map((social) => {
  const url = webLink(about.value?.[social.key])
  return {
    ...social,
    url,
    accessibleLabel: url ? social.label : social.label + '، لینک هنوز ثبت نشده',
  }
}))
const location = computed(() => profile.value?.location ?? null)
const contactPhone = computed(() => about.value?.contactPhone?.trim() || location.value?.contactPhone?.trim())
const phoneHref = computed(() => contactPhone.value ? `tel:${contactPhone.value.replace(/[^+0-9]/g, '')}` : undefined)
const contactEmail = computed(() => about.value?.contactEmail?.trim())
const address = computed(() => about.value?.address?.trim() || location.value?.address?.trim())
const workingHours = computed(() => about.value?.workingHours?.trim() || location.value?.workingHours?.trim())
</script>
