<template>
  <footer
    dir="rtl" class="mx-auto mt-6 mb-4 w-[calc(100%_-_1rem)] max-w-[82rem] rounded-3xl border border-brand-200 bg-brand-50 py-7 text-slate-700 transition-colors sm:w-[calc(100%_-_2rem)] lg:mb-6 lg:py-9 dark:border-brand-900 dark:bg-slate-950 dark:text-slate-300"
  >
    <div class="max-w-7xl mx-auto px-4 lg:px-8">
      <div class="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-200 bg-gradient-to-l from-brand-200 to-brand-50 px-4 py-3 dark:border-brand-800 dark:bg-brand-900 dark:bg-none sm:px-5">
        <h2 class="flex items-center gap-2 font-bold text-brand-900 dark:text-brand-100">
          <UIcon name="i-heroicons-lifebuoy" class="size-6" aria-hidden="true" />
          پشتیبانی کپسول
        </h2>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a v-if="contactPhone" :href="phoneHref" class="inline-flex items-center gap-2 text-sm font-bold text-brand-900 hover:underline dark:text-brand-100">
            <UIcon name="i-heroicons-phone" class="size-5" aria-hidden="true" />
            <bdi dir="ltr">{{ contactPhone }}</bdi>
          </a>
          <NuxtLink to="/contact" class="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-800 dark:bg-brand-300 dark:!text-slate-950 dark:hover:bg-brand-200">
            <UIcon name="i-heroicons-chat-bubble-left-right" class="size-5" aria-hidden="true" />
            ارسال پیام
          </NuxtLink>
        </div>
      </div>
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
              <NuxtLink
                to="/ai-assistant"
                class="inline-block text-sm transition-colors hover:text-brand-800 hover:underline dark:hover:text-brand-300"
              >
                دستیار هوش مصنوعی
              </NuxtLink>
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
