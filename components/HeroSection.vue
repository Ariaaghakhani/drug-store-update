<template>
  <section :aria-labelledby="titleId" class="relative pt-4 pb-2 focus-within:z-10 sm:pt-5">
    <div class="relative isolate rounded-3xl bg-brand-50 dark:bg-gray-900" dir="rtl">
      <div v-if="activeSlide" class="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-3xl" aria-hidden="true">
        <img
          :key="activeSlide.imageUrl"
          :src="activeSlide.imageUrl"
          alt=""
          class="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-[clamp(8.5rem,47vw,12rem)] w-full object-contain object-bottom md:h-full md:object-left-bottom dark:md:start-auto dark:md:w-auto dark:md:max-w-full dark:md:[mask-image:linear-gradient(to_right,black_45%,transparent_100%)]"
          :fetchpriority="currentIndex === 0 ? 'high' : 'auto'"
        />
        <div class="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 from-40% via-brand-50/95 via-57% to-transparent md:bg-gradient-to-l md:from-15% md:via-44% dark:from-gray-900 dark:via-gray-900/95" aria-hidden="true" />
      </div>

      <div :inert="previewSlides ? true : undefined" class="flex flex-col justify-center gap-4 px-5 py-7 sm:px-8 md:gap-3 lg:px-10 lg:pt-7 lg:pb-3" :class="{ 'md:min-h-[clamp(15.5rem,21vw,20.5rem)] md:w-[54%]': activeSlide }">
        <component :is="previewSlides ? 'h3' : 'h1'" :id="titleId" class="text-3xl leading-tight font-black text-gray-900 dark:text-white md:text-[clamp(1.75rem,3.2vw,2.875rem)] md:leading-tight">
          داروخانه کپسول،
          <span class="block text-brand-500 dark:text-brand-400">تا درِ خانهٔ شما</span>
        </component>
        <p class="max-w-xl text-sm leading-7 text-gray-700 sm:text-base dark:text-gray-200">
          دارو و محصولات بهداشتی‌تان را در منزل تحویل بگیرید و از پشتیبانی ۲۴ ساعتهٔ داروسازان مجرب بهره‌مند شوید.
        </p>

        <HeaderSearch banner />

        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span class="text-gray-600 dark:text-gray-300">دستیار هوشمند آنلاین</span>
          <UButton type="button" variant="soft" icon="i-heroicons-chat-bubble-left-right" @click="chatStore.toggleChat()">
            گفتگو با دستیار هوشمند
          </UButton>
        </div>
      </div>

      <div v-if="activeSlide" class="flex min-h-[clamp(8rem,44vw,11rem)] flex-wrap items-end justify-between gap-2 px-5 pb-5 sm:px-8 md:min-h-0 md:pb-3 lg:px-10" aria-label="کنترل‌های بنر">
        <component
          :is="previewSlides ? 'span' : NuxtLink"
          v-if="activeLink"
          :to="previewSlides ? undefined : activeLink"
          class="inline-flex min-h-10 min-w-0 items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-bold text-brand-800 shadow-sm transition hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-700"
        >
          <span class="break-words">{{ activeSlide.linkLabel || 'مشاهدهٔ پیشنهاد' }}</span>
          <UIcon name="i-heroicons-arrow-left" class="size-4 shrink-0" aria-hidden="true" />
        </component>
        <div v-if="slides.length > 1" class="ms-auto flex shrink-0 items-center gap-1 rounded-full bg-white/95 p-1 text-brand-800">
          <button type="button" class="grid size-9 place-items-center rounded-full hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-700" aria-label="تصویر قبلی" @click="showSlide(-1)">
            <UIcon name="i-heroicons-chevron-right" class="size-4" aria-hidden="true" />
          </button>
          <span class="px-1 text-xs tabular-nums" aria-live="polite">
            {{ (currentIndex + 1).toLocaleString('fa-IR') }} از {{ slides.length.toLocaleString('fa-IR') }}
          </span>
          <button type="button" class="grid size-9 place-items-center rounded-full hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-700" aria-label="تصویر بعدی" @click="showSlide(1)">
            <UIcon name="i-heroicons-chevron-left" class="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useChatStore } from '~/stores/chat'
import { DEFAULT_HOME_HERO_SLIDES } from '~/utils/homeHeroSlides'
import { safeLinkUrl } from '~/utils/safeLink'
import { NuxtLink } from '#components'

const props = defineProps({ previewSlides: Array })
const titleId = useId()
const chatStore = useChatStore()
const { profile } = useStoreProfile()
const activeIndex = ref(0)
const slides = computed(() => props.previewSlides ?? profile.value?.homeHeroSlides ?? DEFAULT_HOME_HERO_SLIDES)
const currentIndex = computed(() => (activeIndex.value < slides.value.length ? activeIndex.value : 0))
const activeSlide = computed(() => slides.value[currentIndex.value])
const activeLink = computed(() => safeLinkUrl(activeSlide.value?.linkUrl))

function showSlide(step) {
  const count = slides.value.length
  activeIndex.value = (currentIndex.value + step + count) % count
}
</script>
