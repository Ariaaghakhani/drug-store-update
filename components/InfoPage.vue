<template>
  <UContainer>
    <div dir="rtl" class="py-6 sm:py-10">
      <nav aria-label="مسیر صفحه" class="mb-4 flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
        <NuxtLink to="/" class="hover:text-brand-600 dark:hover:text-brand-300">صفحه اصلی</NuxtLink>
        <span aria-hidden="true">/</span>
        <span aria-current="page" class="font-medium text-gray-700 dark:text-gray-200">{{ title }}</span>
      </nav>

      <header class="mb-6 flex items-center gap-4 border-b border-gray-200 pb-6 sm:mb-8 dark:border-gray-800">
        <span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 sm:size-14 dark:bg-brand-900/40 dark:text-brand-300">
          <UIcon :name="icon" aria-hidden="true" class="size-6 sm:size-7" />
        </span>
        <div class="min-w-0">
          <h1 class="text-2xl font-black text-gray-900 sm:text-3xl dark:text-white">{{ titleParts.before }}<span class="text-brand-500 dark:text-brand-400">{{ titleParts.accent }}</span>{{ titleParts.after }}</h1>
          <p v-if="subtitle" class="mt-1 text-sm text-gray-600 sm:text-base dark:text-gray-400">{{ subtitle }}</p>
        </div>
      </header>

      <div class="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
        <div class="min-w-0 lg:col-span-9">
          <slot />
        </div>

        <aside class="space-y-4 lg:sticky lg:top-24 lg:col-span-3">
          <nav aria-label="صفحه‌های اطلاع‌رسانی" class="rounded-2xl border border-gray-200 bg-white p-2 dark:border-gray-800 dark:bg-gray-900">
            <NuxtLink
              v-for="link in INFO_LINKS"
              :key="link.to"
              :to="link.to"
              class="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-gray-700 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-brand-500 dark:text-gray-300 dark:hover:bg-gray-800"
              exact-active-class="bg-brand-50 font-bold text-brand-800 hover:bg-brand-50 dark:bg-brand-900/40 dark:text-brand-200 dark:hover:bg-brand-900/40"
            >
              <UIcon :name="link.icon" class="size-5 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
              {{ link.label }}
            </NuxtLink>
          </nav>

          <div class="rounded-2xl bg-brand-900 p-5 text-white dark:bg-brand-900/60">
            <p class="font-black">سؤالی دارید؟</p>
            <p class="mt-1 text-sm leading-7 text-brand-100">پشتیبانی و داروسازان کپسول پاسخگوی شما هستند.</p>
            <NuxtLink to="/contact" class="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-brand-900 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <UIcon name="i-heroicons-chat-bubble-left-right" class="size-5" aria-hidden="true" />
              ارسال پیام
            </NuxtLink>
          </div>
        </aside>
      </div>
    </div>
  </UContainer>
</template>

<script setup>
const props = defineProps({
  title: { type: String, required: true },
  accent: { type: String, default: '' },
  icon: { type: String, required: true },
  subtitle: { type: String, default: '' },
})

const titleParts = computed(() => {
  const word = props.accent && props.title.includes(props.accent) ? props.accent : props.title.split(' ').at(-1)
  const start = props.title.lastIndexOf(word)
  return { before: props.title.slice(0, start), accent: word, after: props.title.slice(start + word.length) }
})

const INFO_LINKS = [
  { to: '/about', label: 'درباره ما', icon: 'i-heroicons-building-storefront' },
  { to: '/contact', label: 'تماس با ما', icon: 'i-heroicons-envelope' },
  { to: '/terms', label: 'شرایط استفاده', icon: 'i-heroicons-document-text' },
  { to: '/privacy', label: 'حریم خصوصی', icon: 'i-heroicons-shield-check' },
  { to: '/returns', label: 'بازگشت کالا و لغو سفارش', icon: 'i-heroicons-arrow-uturn-right' },
  { to: '/accessibility', label: 'دسترسی‌پذیری', icon: 'i-heroicons-user-circle' },
]
</script>
