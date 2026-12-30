<template>
  <InfoPage title="درباره ما" accent="درباره" icon="i-heroicons-building-storefront">
    <div>
      <div class="relative">
        <Transition name="sk">
          <div v-if="loading" key="skeleton" class="space-y-3">
            <USkeleton class="h-10 w-56 mx-auto" />
            <USkeleton class="h-4 w-full" />
            <USkeleton class="h-4 w-full" />
            <USkeleton class="h-4 w-2/3" />
          </div>

          <div v-else-if="about" key="content" class="space-y-8">
            <section v-if="about.title || about.logoUrl || about.content" class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8 dark:border-gray-800 dark:bg-gray-900">
              <img v-if="about.logoUrl" :src="about.logoUrl" :alt="about.title" class="mb-4 h-16 max-w-full object-contain" />
              <h2 v-if="about.title && about.title !== 'درباره ما'" class="mb-4 text-xl font-bold text-gray-900 sm:text-2xl dark:text-white">{{ about.title }}</h2>
              <InfoText :text="htmlToText(about.content)" />
            </section>

            <div v-if="about.mission || about.vision" class="grid sm:grid-cols-2 gap-4">
              <section v-if="about.mission" class="rounded-2xl border border-brand-100 bg-brand-50 p-5 dark:border-brand-900 dark:bg-brand-900/30">
                <h2 class="mb-2 flex items-center gap-2 font-black text-brand-900 dark:text-brand-100"><UIcon name="i-heroicons-flag" class="size-5" aria-hidden="true" />مأموریت ما</h2>
                <InfoText :text="htmlToText(about.mission)" />
              </section>
              <section v-if="about.vision" class="rounded-2xl border border-brand-100 bg-brand-50 p-5 dark:border-brand-900 dark:bg-brand-900/30">
                <h2 class="mb-2 flex items-center gap-2 font-black text-brand-900 dark:text-brand-100"><UIcon name="i-heroicons-eye" class="size-5" aria-hidden="true" />چشم‌انداز</h2>
                <InfoText :text="htmlToText(about.vision)" />
              </section>
            </div>

            <section v-if="contactRows.length" aria-labelledby="about-contact-heading" class="space-y-4">
              <h2 id="about-contact-heading" class="text-lg font-black text-gray-900 dark:text-white">راه‌های <span class="text-brand-500 dark:text-brand-400">ارتباطی</span></h2>
              <ul class="grid gap-3 sm:grid-cols-2">
                <li v-for="row in contactRows" :key="row.icon" class="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-sm dark:border-gray-800 dark:bg-gray-900">
                  <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                    <UIcon :name="row.icon" class="size-5" aria-hidden="true" />
                  </span>
                  <span class="min-w-0 space-y-0.5">
                    <span class="block text-xs text-gray-500 dark:text-gray-400">{{ row.label }}</span>
                    <a v-if="row.href" :href="row.href" class="block break-words font-bold text-gray-900 hover:text-brand-700 dark:text-white dark:hover:text-brand-300" dir="auto">{{ row.text }}</a>
                    <span v-else class="block whitespace-pre-line break-words font-bold text-gray-900 dark:text-white">{{ row.text }}</span>
                  </span>
                </li>
              </ul>
            </section>
          </div>

          <div v-else key="empty" class="text-center py-16">
            <UIcon name="i-heroicons-information-circle" class="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto" />
            <h2 class="text-base font-bold text-gray-900 dark:text-white mt-4 mb-2">اطلاعاتی ثبت نشده است</h2>
            <UButton to="/" color="primary" class="mt-4" icon="i-heroicons-home">بازگشت به صفحه اصلی</UButton>
          </div>
        </Transition>
      </div>
    </div>
  </InfoPage>
</template>

<script setup>
import { htmlToText } from '~/utils/storefrontGoods.js'

const app = useNuxtApp()

const about = ref(null)
const loading = ref(true)

const contactRows = computed(() => {
  const a = about.value
  if (!a) return []
  return [
    a.contactPhone && { icon: 'i-heroicons-phone', label: 'تلفن', text: a.contactPhone, href: `tel:${a.contactPhone}` },
    a.contactEmail && { icon: 'i-heroicons-envelope', label: 'ایمیل', text: a.contactEmail, href: `mailto:${a.contactEmail}` },
    a.address && { icon: 'i-heroicons-map-pin', label: 'نشانی', text: a.address },
    a.workingHours && { icon: 'i-heroicons-clock', label: 'ساعت کاری', text: a.workingHours },
    a.instagram && { icon: 'i-heroicons-camera', label: 'اینستاگرام', text: a.instagram },
    a.telegram && { icon: 'i-heroicons-paper-airplane', label: 'تلگرام', text: a.telegram },
    a.whatsapp && { icon: 'i-heroicons-chat-bubble-left-right', label: 'واتس‌اپ', text: a.whatsapp },
  ].filter(Boolean)
})

onMounted(async () => {
  try {
    about.value = (await app.$api.storefront.getAboutUs()).data.data ?? null
  } catch {
    about.value = null
  } finally {
    loading.value = false
  }
})

useHead({ title: 'درباره ما | داروخانه آنلاین' })
</script>

<style scoped>
.sk-enter-active { transition: opacity 0.25s ease; }
.sk-leave-active { transition: opacity 0.25s ease; position: absolute; inset: 0; }
.sk-enter-from, .sk-leave-to { opacity: 0; }
</style>
