<template>
  <section aria-labelledby="home-services-heading" class="py-8 lg:py-10">
    <h2 id="home-services-heading" class="mb-6 text-xl font-black text-gray-900 lg:text-2xl dark:text-white">
      خدمات <span class="text-brand-500 dark:text-brand-400">کپسول</span>
    </h2>
    <ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <li v-for="item in services" :key="item.title">
        <component
          :is="item.to ? NuxtLink : 'div'"
          v-bind="item.to ? { to: item.to } : {}"
          class="flex h-full items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
          :class="item.to ? 'transition-colors hover:border-brand-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 dark:hover:border-brand-500' : ''"
        >
          <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
            <UIcon :name="item.icon" class="size-6" aria-hidden="true" />
          </span>
          <span class="min-w-0">
            <span class="block font-bold text-gray-900 dark:text-white">{{ item.title }}</span>
            <span class="mt-1 block text-sm leading-6 text-gray-600 dark:text-gray-400">{{ item.text }}</span>
          </span>
        </component>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { NuxtLink } from '#components'

const { prescriptionEnabled } = useStoreProfile()

const services = computed(() => [
  { icon: 'i-heroicons-truck', title: 'تحویل در منزل', text: 'دارو و محصولات بهداشتی را در خانه تحویل بگیرید.' },
  { icon: 'i-heroicons-chat-bubble-left-right', title: 'مشاوره با داروساز', text: 'پیش از خرید یا مصرف، سؤال خود را بپرسید.', to: '/contact' },
  prescriptionEnabled.value && { icon: 'i-heroicons-document-text', title: 'ثبت نسخه آنلاین', text: 'تصویر نسخه را بفرستید تا داروخانه آماده‌اش کند.', to: '/panel/prescriptions/new' },
  { icon: 'i-heroicons-shield-check', title: 'پرداخت امن', text: 'پرداخت از درگاه بانکی معتبر انجام می‌شود.' },
].filter(Boolean))
</script>
