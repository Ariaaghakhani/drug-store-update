<template>
  <footer
    class="border-t border-teal-400/20 bg-gray-900 py-9 text-gray-300 transition-colors duration-300 lg:py-12 dark:bg-gray-950"
  >
    <div class="max-w-7xl mx-auto px-4 lg:px-8">
      <!-- Footer Top -->
      <div
        class="mb-5 grid grid-cols-1 gap-7 border-b border-white/10 pb-7 sm:grid-cols-2 lg:grid-cols-[1.05fr_0.8fr_0.8fr_1.35fr] lg:gap-8"
      >
        <!-- Brand Section -->
        <div class="sm:col-span-2 lg:col-span-1">
          <NuxtLink to="/" aria-label="صفحه اصلی" class="inline-flex mb-4 rounded-lg">
            <img v-if="logoUrl" :src="logoUrl" alt="لوگوی فروشگاه" class="h-12 max-w-36 rounded-lg bg-white object-contain p-1.5" />
            <BrandLogo v-else force-dark />
          </NuxtLink>
          <p class="text-sm leading-7 mb-6 text-gray-400">
            داروخانه آنلاین قابل اعتماد شما که راه‌حل‌های سلامت و تندرستی را با
            فناوری پیشرفته و مراقبت شخصی‌سازی شده ارائه می‌دهد.
          </p>
          <nav aria-label="شبکه‌های اجتماعی" class="flex flex-wrap gap-2">
            <component
              :is="social.url ? 'a' : 'button'"
              v-for="social in socialLinks"
              :key="social.key"
              :href="social.url || undefined"
              :type="social.url ? undefined : 'button'"
              :aria-disabled="social.url ? undefined : true"
              :aria-label="social.accessibleLabel"
              :title="social.accessibleLabel"
              :target="social.url ? '_blank' : undefined"
              :rel="social.url ? 'noopener noreferrer' : undefined"
              class="grid size-10 place-items-center rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-teal-300"
              :class="social.url
                ? 'border-teal-400/20 bg-teal-400/8 text-teal-300 hover:border-teal-300/60 hover:bg-teal-400/20 hover:text-white'
                : 'cursor-default border-teal-400/15 bg-white/5 text-teal-200/65'"
            >
              <svg viewBox="0 0 24 24" class="size-5 fill-current" aria-hidden="true">
                <path :d="social.icon" />
              </svg>
            </component>
          </nav>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-base font-bold text-white mb-4">دسترسی سریع</h3>
          <ul class="space-y-3">
            <li>
              <NuxtLink
                to="/upload"
                class="text-sm text-gray-400 hover:text-teal-400 transition-colors inline-block"
              >
                بارگذاری نسخه
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/search"
                class="text-sm text-gray-400 hover:text-teal-400 transition-colors inline-block"
              >
                جستجوی دارو
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/products"
                class="text-sm text-gray-400 hover:text-teal-400 transition-colors inline-block"
              >
                محصولات سلامت
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/blog"
                class="text-sm text-gray-400 hover:text-teal-400 transition-colors inline-block"
              >
                وبلاگ سلامتی
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/ai-assistant"
                class="text-sm text-gray-400 hover:text-teal-400 transition-colors inline-block"
              >
                دستیار هوش مصنوعی
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Support -->
        <div>
          <h3 class="text-base font-bold text-white mb-4">پشتیبانی</h3>
          <ul class="space-y-3">
            <li>
              <NuxtLink
                to="/help"
                class="text-sm text-gray-400 hover:text-teal-400 transition-colors inline-block"
              >
                مرکز راهنمایی
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/contact"
                class="text-sm text-gray-400 hover:text-teal-400 transition-colors inline-block"
              >
                تماس با داروساز
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/track-order"
                class="text-sm text-gray-400 hover:text-teal-400 transition-colors inline-block"
              >
                پیگیری سفارش
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/returns"
                class="text-sm text-gray-400 hover:text-teal-400 transition-colors inline-block"
              >
                بازگشت کالا
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/privacy"
                class="text-sm text-gray-400 hover:text-teal-400 transition-colors inline-block"
              >
                حریم خصوصی
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">
          <h3 class="mb-4 text-base font-bold text-white">تماس با ما</h3>
          <ul class="space-y-3 text-sm leading-6">
            <li v-if="contactPhone" class="flex items-start gap-3">
              <UIcon name="i-heroicons-phone" class="size-5 shrink-0 text-teal-400" aria-hidden="true" />
              <a :href="`tel:${contactPhone.replace(/[^+0-9]/g, '')}`" dir="ltr" class="hover:text-teal-400">
                {{ contactPhone }}
              </a>
            </li>
            <li v-if="contactEmail" class="flex min-w-0 items-start gap-3">
              <UIcon name="i-heroicons-envelope" class="size-5 shrink-0 text-teal-400" aria-hidden="true" />
              <a :href="`mailto:${contactEmail}`" dir="ltr" class="break-all hover:text-teal-400">
                {{ contactEmail }}
              </a>
            </li>
            <li v-if="address || location" class="flex items-start gap-3">
              <UIcon name="i-heroicons-map-pin" class="size-5 shrink-0 text-teal-400" aria-hidden="true" />
              <div class="min-w-0 space-y-1">
                <p v-if="address" class="whitespace-pre-line break-words">{{ address }}</p>
                <NuxtLink v-if="location" to="/contact#store-location" class="text-teal-400 hover:text-white">
                  نقشه و مسیریابی
                </NuxtLink>
              </div>
            </li>
            <li v-if="workingHours" class="flex items-start gap-3">
              <UIcon name="i-heroicons-clock" class="size-5 shrink-0 text-teal-400" aria-hidden="true" />
              <span class="whitespace-pre-line break-words">{{ workingHours }}</span>
            </li>
            <li>
              <NuxtLink to="/contact" class="inline-flex items-center gap-3 hover:text-teal-400">
                <UIcon name="i-heroicons-chat-bubble-left-right" class="size-5 shrink-0 text-teal-400" aria-hidden="true" />
                ارسال پیام
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div
        class="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-right"
      >
        <p class="text-sm text-gray-500">
          © ۱۴۰۳ CAPSULE کپسول. تمام حقوق محفوظ است. داروخانه مجاز - شماره پروانه:
          ۱۲۳۴۵۶۷
        </p>
        <div class="flex items-center gap-4">
          <NuxtLink
            to="/terms"
            class="text-sm text-gray-400 hover:text-white transition-colors"
          >
            شرایط استفاده
          </NuxtLink>
          <span class="text-gray-700">•</span>
          <NuxtLink
            to="/privacy"
            class="text-sm text-gray-400 hover:text-white transition-colors"
          >
            حریم خصوصی
          </NuxtLink>
          <span class="text-gray-700">•</span>
          <NuxtLink
            to="/accessibility"
            class="text-sm text-gray-400 hover:text-white transition-colors"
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
const contactEmail = computed(() => about.value?.contactEmail?.trim())
const address = computed(() => about.value?.address?.trim() || location.value?.address?.trim())
const workingHours = computed(() => about.value?.workingHours?.trim() || location.value?.workingHours?.trim())
</script>
