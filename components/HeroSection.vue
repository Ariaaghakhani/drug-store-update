<template>
  <section class="pt-4 pb-2 sm:pt-5" aria-labelledby="home-hero-title">
    <div class="relative isolate overflow-hidden rounded-3xl bg-[#e1f4f4] dark:bg-gray-800" dir="rtl">
      <template v-if="activeSlide">
        <img
          :key="activeSlide.imageUrl"
          :src="activeSlide.imageUrl"
          alt=""
          class="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-[clamp(8.5rem,47vw,12rem)] w-full object-contain object-bottom md:h-full md:object-[left_bottom]"
          :fetchpriority="activeIndex === 0 ? 'high' : 'auto'"
        />
        <div class="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#e1f4f4] from-40% via-[#e1f4f4]/95 via-57% to-transparent md:bg-gradient-to-l md:from-15% md:via-44% dark:from-gray-900 dark:via-gray-900/95" aria-hidden="true" />
      </template>

      <div class="flex flex-col justify-center gap-4 px-5 py-7 sm:px-8 md:gap-3 lg:px-10 lg:pt-7 lg:pb-3" :class="{ 'md:min-h-[clamp(15.5rem,21vw,20.5rem)] md:w-[54%]': activeSlide }">
        <h1 id="home-hero-title" class="text-3xl leading-tight font-black text-gray-900 dark:text-white md:text-[clamp(1.75rem,3.2vw,2.875rem)] md:leading-tight">
          داروخانه کپسول،
          <span class="text-brand-600 dark:text-brand-300">تا درِ خانهٔ شما</span>
        </h1>
        <p class="max-w-xl text-sm leading-7 text-gray-700 sm:text-base dark:text-gray-200">
          دارو و محصولات بهداشتی‌تان را در منزل تحویل بگیرید و از پشتیبانی ۲۴ ساعتهٔ داروسازان مجرب بهره‌مند شوید.
        </p>

        <form class="flex items-center gap-2 rounded-xl border border-brand-200 bg-white p-1.5 dark:border-gray-600 dark:bg-gray-900" role="search" @submit.prevent="handleSearch">
          <label for="home-hero-search" class="sr-only">جست‌وجوی محصولات</label>
          <input
            id="home-hero-search"
            v-model="searchQuery"
            type="search"
            class="min-w-0 flex-1 rounded-lg bg-transparent px-2 py-2 text-sm text-gray-900 outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-white"
            placeholder="جست‌وجوی دارو، مکمل یا محصول بهداشتی"
          />
          <UButton type="submit" icon="i-heroicons-magnifying-glass" size="lg" aria-label="جست‌وجو" />
        </form>

        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span class="text-gray-600 dark:text-gray-300">دستیار هوشمند آنلاین</span>
          <UButton type="button" variant="soft" icon="i-heroicons-chat-bubble-left-right" @click="chatStore.toggleChat()">
            گفتگو با دستیار هوشمند
          </UButton>
        </div>
      </div>

      <div v-if="activeSlide" class="flex min-h-[clamp(8rem,44vw,11rem)] flex-wrap items-end justify-between gap-2 px-5 pb-5 sm:px-8 md:min-h-0 md:pb-3 lg:px-10" aria-label="کنترل‌های بنر">
        <NuxtLink
          v-if="activeSlide.linkUrl"
          :to="activeSlide.linkUrl"
          class="inline-flex min-h-10 min-w-0 items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-bold text-brand-800 shadow-sm transition hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-700"
        >
          <span class="break-words">{{ activeSlide.linkLabel || 'مشاهدهٔ پیشنهاد' }}</span>
          <UIcon name="i-heroicons-arrow-left" class="size-4 shrink-0" aria-hidden="true" />
        </NuxtLink>
        <div v-if="slides.length > 1" class="ms-auto flex shrink-0 items-center gap-1 rounded-full bg-white/95 p-1 text-brand-800">
          <button type="button" class="grid size-9 place-items-center rounded-full hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-700" aria-label="تصویر قبلی" @click="activeIndex = (activeIndex - 1 + slides.length) % slides.length">
            <UIcon name="i-heroicons-chevron-right" class="size-4" aria-hidden="true" />
          </button>
          <span class="px-1 text-xs tabular-nums" aria-live="polite">
            {{ (activeIndex + 1).toLocaleString('fa-IR') }} از {{ slides.length.toLocaleString('fa-IR') }}
          </span>
          <button type="button" class="grid size-9 place-items-center rounded-full hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-700" aria-label="تصویر بعدی" @click="activeIndex = (activeIndex + 1) % slides.length">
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

const chatStore = useChatStore()
const router = useRouter()
const { profile } = useStoreProfile()
const searchQuery = ref('')
const activeIndex = ref(0)
const slides = computed(() => profile.value?.homeHeroSlides ?? DEFAULT_HOME_HERO_SLIDES)
const activeSlide = computed(() => slides.value[activeIndex.value] ?? slides.value[0])

watch(slides, () => { activeIndex.value = 0 })

function handleSearch() {
  const search = searchQuery.value.trim()
  if (search) router.push({ path: '/medications', query: { search } })
}
</script>
