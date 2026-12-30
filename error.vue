<template>
  <div class="font-dana" dir="rtl">
    <UApp :locale="faLocale">
      <NuxtLayout>
        <UContainer>
          <main class="flex flex-col items-center py-16 text-center sm:py-28">
            <div v-if="notFound" class="flex items-center gap-3 sm:gap-5" role="img" :aria-label="'خطای ' + codeText">
              <span class="text-6xl font-black leading-none text-brand-500 sm:text-8xl dark:text-brand-400" aria-hidden="true">{{ fourText }}</span>
              <span class="grid size-24 place-items-center rounded-full bg-brand-50 sm:size-40 dark:bg-brand-900/40" aria-hidden="true">
                <span class="flex h-6 w-16 -rotate-45 overflow-hidden rounded-full shadow-lg sm:h-10 sm:w-24">
                  <span class="flex-1 bg-brand-500 dark:bg-brand-400" />
                  <span class="flex-1 bg-brand-200" />
                </span>
              </span>
              <span class="text-6xl font-black leading-none text-brand-500 sm:text-8xl dark:text-brand-400" aria-hidden="true">{{ fourText }}</span>
            </div>
            <p v-else class="text-6xl font-black leading-none text-brand-500 sm:text-8xl dark:text-brand-400">{{ codeText }}</p>

            <h1 class="mt-6 text-2xl font-black text-gray-900 sm:text-4xl dark:text-white">
              {{ notFound ? 'صفحه' : 'مشکلی' }} <span class="text-brand-500 dark:text-brand-400">{{ notFound ? 'پیدا نشد' : 'پیش آمد' }}</span>
            </h1>
            <p class="mt-3 max-w-lg text-sm leading-loose text-gray-600 sm:text-base dark:text-gray-400">
              {{ notFound ? 'آدرسی که باز کردید وجود ندارد یا جابه‌جا شده است.' : 'این صفحه الان باز نمی‌شود. کمی بعد دوباره امتحان کنید.' }}
            </p>

            <div class="mt-8 flex flex-wrap justify-center gap-3">
              <UButton color="primary" size="lg" icon="i-heroicons-home" @click="goHome">بازگشت به صفحه اصلی</UButton>
              <UButton color="neutral" variant="outline" size="lg" @click="goBack">صفحه قبل</UButton>
            </div>
          </main>
        </UContainer>
      </NuxtLayout>
    </UApp>
  </div>
</template>

<script setup>
const props = defineProps({
  error: { type: Object, default: () => ({}) },
})

const faLocale = defineLocale({
  name: 'Persian',
  code: 'fa',
  dir: 'rtl',
  messages: {},
})

const statusCode = computed(() => Number(props.error?.statusCode) || 500)
const notFound = computed(() => statusCode.value === 404)
const codeText = computed(() => statusCode.value.toLocaleString('fa-IR', { useGrouping: false }))
const fourText = (4).toLocaleString('fa-IR')
const router = useRouter()

useHead({ title: () => (notFound.value ? 'صفحه پیدا نشد' : 'خطا') + ' | کپسول' })
useSeoMeta({ robots: 'noindex' })

function goHome() {
  clearError({ redirect: '/' })
}

function goBack() {
  if (import.meta.client && window.history.state?.back) router.back()
  else goHome()
}
</script>
