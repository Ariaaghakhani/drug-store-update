<template>
  <UPopover
    v-model:open="open"
    :content="{ side: 'bottom', align: 'start', sideOffset: 14, collisionPadding: 16 }"
    :ui="{ content: 'z-[65] w-[min(70rem,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-brand-100 bg-white font-dana p-0 shadow-2xl shadow-gray-900/15 dark:border-brand-900/60 dark:bg-gray-900' }"
  >
    <button
      type="button"
      class="flex h-11 shrink-0 items-center gap-1 rounded-lg px-1 text-sm font-semibold text-gray-600 transition-colors hover:text-teal-500 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-500 data-[state=open]:text-teal-500 lg:text-base dark:text-gray-300 dark:hover:text-teal-400 dark:data-[state=open]:text-teal-400"
    >
      {{ title }}
      <UIcon name="mdi:menu-down" class="size-4 shrink-0 transition-transform" :class="{ 'rotate-180': open }" aria-hidden="true" />
    </button>

    <template #content>
      <div v-if="categories.length" dir="rtl" class="mega-menu-grid grid bg-white dark:bg-gray-900">
        <aside class="menu-scroll min-h-0 overflow-y-auto border-e border-brand-100 bg-gray-50 p-3 dark:border-brand-900/70 dark:bg-gray-800/50">
          <div dir="rtl" class="space-y-1">
            <NuxtLink :to="basePath" class="mb-2 flex items-center gap-2 rounded-xl border border-brand-100 bg-white px-3 py-3 text-sm font-bold text-brand-800 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-500 dark:border-brand-900 dark:bg-gray-900 dark:text-brand-200" @click="close">
              <UIcon name="i-heroicons-squares-2x2" class="size-5 shrink-0" />
              {{ allLabel }}
              <UIcon name="i-heroicons-arrow-left" class="ms-auto size-4 shrink-0" />
            </NuxtLink>
            <button
              v-for="category in categories"
              :key="category.id"
              type="button"
              class="group flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand-500"
              :class="activeCategory?.id === category.id ? 'bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-100' : 'text-gray-700 hover:bg-white hover:text-brand-800 dark:text-gray-200 dark:hover:bg-gray-800'"
              :aria-pressed="activeCategory?.id === category.id"
              @mouseenter="activeId = category.id"
              @focus="activeId = category.id"
              @click="activeId = category.id"
            >
              <CategoryMenuIcon :name="category.name" class="size-6 shrink-0 text-brand-700 dark:text-brand-300" />
              <span class="min-w-0 flex-1 wrap-anywhere">{{ category.name }}</span>
              <UIcon name="i-heroicons-chevron-left" class="size-4 shrink-0 opacity-70 transition-transform group-hover:-translate-x-0.5" />
            </button>
          </div>
        </aside>

        <div v-if="activeCategory" ref="detailScroll" class="menu-scroll min-h-0 overflow-y-auto p-4 lg:p-6">
          <div dir="rtl">
            <div class="flex items-center gap-4 rounded-2xl border border-brand-100 bg-gradient-to-l from-brand-50 to-white p-4 lg:gap-6 lg:p-5 dark:border-brand-900 dark:from-brand-900 dark:to-gray-900">
              <div class="flex min-w-0 flex-1 items-start gap-3">
                <span class="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-brand-700 shadow-sm dark:bg-gray-800 dark:text-brand-300 lg:size-14">
                  <CategoryMenuIcon :name="activeCategory.name" class="size-8" />
                </span>
                <div class="min-w-0 flex-1">
                  <h2 class="wrap-anywhere text-lg font-black leading-8 text-gray-900 lg:text-2xl dark:text-white">{{ activeCategory.name }}</h2>
                  <NuxtLink :to="categoryLink(activeCategory)" class="mt-2 inline-flex items-center gap-1.5 rounded-lg text-sm font-bold text-brand-800 hover:text-brand-600 focus-visible:outline-2 focus-visible:outline-brand-500 dark:text-brand-300" @click="close">
                    مشاهده {{ allLabel }} این دسته
                    <UIcon name="i-heroicons-arrow-left" class="size-4 shrink-0" />
                  </NuxtLink>
                </div>
              </div>
              <div v-if="activeCategory.imageUrl && failedImageId !== activeCategory.id" class="size-24 shrink-0 overflow-hidden rounded-2xl bg-white lg:size-28 dark:bg-gray-800">
                <img :src="activeCategory.imageUrl" alt="" class="size-full object-contain" @error="failedImageId = activeCategory.id" />
              </div>
              <div v-else-if="activeArtwork" class="size-24 shrink-0 rounded-2xl bg-white lg:size-28 dark:bg-gray-800" :style="activeArtwork" aria-hidden="true" />
            </div>

            <div v-if="activeCategory.children?.length" class="mt-5 grid grid-cols-2 items-start gap-x-4 gap-y-5 lg:grid-cols-3 lg:gap-x-5">
              <section v-for="group in activeCategory.children" :key="group.id" class="min-w-0">
                <NuxtLink :to="categoryLink(group)" class="flex min-w-0 items-center gap-2 rounded-xl bg-brand-50 px-3 py-2.5 text-sm font-extrabold leading-6 text-brand-800 hover:bg-brand-100 focus-visible:outline-2 focus-visible:outline-brand-500 dark:bg-brand-900 dark:text-brand-100 dark:hover:bg-brand-800" @click="close">
                  <CategoryMenuIcon :name="group.name" class="size-5 shrink-0 text-brand-700 dark:text-brand-300" />
                  <span class="min-w-0 flex-1 wrap-anywhere">{{ group.name }}</span>
                  <UIcon name="i-heroicons-chevron-left" class="size-4 shrink-0" />
                </NuxtLink>
                <CategoryMegaMenuBranch v-if="group.children?.length" :categories="group.children" :base-path="basePath" class="mt-2" @navigate="close" />
              </section>
            </div>
          </div>
        </div>
      </div>
      <div v-else dir="rtl" class="p-4">
        <NuxtLink :to="basePath" class="flex items-center gap-3 rounded-xl bg-brand-50 p-4 font-bold text-brand-800 hover:bg-brand-100 dark:bg-brand-900/40 dark:text-brand-200" @click="close">
          <UIcon name="i-heroicons-squares-2x2" class="size-5" />
          {{ allLabel }}
          <UIcon name="i-heroicons-arrow-left" class="ms-auto size-4" />
        </NuxtLink>
      </div>
    </template>
  </UPopover>
</template>

<script setup>
import { categoryArtwork } from '@/utils/categoryArtwork'

const props = defineProps({
  categories: { type: Array, default: () => [] },
  title: { type: String, default: 'محصولات' },
  basePath: { type: String, default: '/medications' },
  allLabel: { type: String, default: 'همه محصولات' },
})
const open = ref(false)
const activeId = ref(null)
const detailScroll = ref(null)
const failedImageId = ref(null)
const route = useRoute()
const capsuleArtwork = useRuntimeConfig().public.TENANT_ID === 'capsule-pharmacy'

const activeCategory = computed(() => props.categories.find((category) => category.id === activeId.value) ?? props.categories[0] ?? null)
const activeArtwork = computed(() => capsuleArtwork && props.basePath === '/medications' && activeCategory.value ? categoryArtwork(activeCategory.value.name) : null)

function categoryLink(category) {
  return { path: props.basePath, query: { categoryId: String(category.id) } }
}

function close() {
  open.value = false
}

watch(open, (isOpen) => {
  if (isOpen) activeId.value = props.categories[0]?.id ?? null
})
watch(() => activeCategory.value?.id, () => {
  failedImageId.value = null
  if (detailScroll.value) detailScroll.value.scrollTop = 0
})
watch(() => route.fullPath, close)
</script>

<style scoped>
.mega-menu-grid {
  grid-template-columns: minmax(12rem, 27%) minmax(0, 1fr);
  height: min(32rem, 67dvh, var(--reka-popover-content-available-height, 67dvh));
}

.menu-scroll {
  direction: ltr;
  scrollbar-width: thin;
  scrollbar-color: var(--color-brand-300) transparent;
  scrollbar-gutter: stable;
}

.menu-scroll::-webkit-scrollbar {
  width: 7px;
}

.menu-scroll::-webkit-scrollbar-thumb {
  background: var(--color-brand-300);
  border-radius: 999px;
}
</style>
