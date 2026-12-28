<template>
  <UPopover
    v-model:open="open"
    :content="{ side: 'bottom', align: 'start', sideOffset: 14, collisionPadding: 16 }"
    :ui="{ content: 'z-[65] w-[min(70rem,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-teal-100 bg-white font-storefront p-0 shadow-2xl shadow-slate-900/15 dark:border-teal-900/60 dark:bg-[#102629]' }"
  >
    <button
      type="button"
      class="flex h-11 shrink-0 items-center gap-1 rounded-full px-2 text-xs font-bold text-slate-700 transition-colors hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-teal-500 data-[state=open]:bg-[#008e88] data-[state=open]:text-white lg:gap-2 lg:px-4 lg:text-sm dark:text-teal-100 dark:hover:bg-teal-950"
    >
      {{ title }}
      <UIcon name="i-heroicons-chevron-down" class="size-4 shrink-0 transition-transform" :class="{ 'rotate-180': open }" aria-hidden="true" />
    </button>

    <template #content>
      <div v-if="categories.length" dir="rtl" class="mega-menu-grid grid bg-white dark:bg-[#102629]">
        <aside class="menu-scroll min-h-0 overflow-y-auto border-l border-teal-100 bg-[#f7fbfa] p-3 dark:border-teal-900/70 dark:bg-[#122d30]">
          <div dir="rtl" class="space-y-1">
            <NuxtLink :to="basePath" class="mb-2 flex items-center gap-2 rounded-xl border border-teal-100 bg-white px-3 py-3 text-sm font-bold text-teal-800 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-teal-500 dark:border-teal-900 dark:bg-[#102629] dark:text-teal-200" @click="close">
              <UIcon name="i-heroicons-squares-2x2" class="size-5 shrink-0" />
              {{ allLabel }}
              <UIcon name="i-heroicons-arrow-left" class="ms-auto size-4 shrink-0" />
            </NuxtLink>
            <button
              v-for="category in categories"
              :key="category.id"
              type="button"
              class="group flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-teal-500"
              :class="activeCategory?.id === category.id ? 'bg-[#ccefeb] text-[#075e5a] dark:bg-[#214b4b] dark:text-teal-100' : 'text-slate-700 hover:bg-white hover:text-teal-800 dark:text-slate-200 dark:hover:bg-[#18383b]'"
              :aria-pressed="activeCategory?.id === category.id"
              @mouseenter="activeId = category.id"
              @focus="activeId = category.id"
              @click="activeId = category.id"
            >
              <CategoryMenuIcon :name="category.name" class="size-6 shrink-0 text-teal-700 dark:text-teal-300" />
              <span class="min-w-0 flex-1 wrap-anywhere">{{ category.name }}</span>
              <UIcon name="i-heroicons-chevron-left" class="size-4 shrink-0 opacity-70 transition-transform group-hover:-translate-x-0.5" />
            </button>
          </div>
        </aside>

        <div v-if="activeCategory" ref="detailScroll" class="menu-scroll min-h-0 overflow-y-auto p-4 lg:p-6">
          <div dir="rtl">
            <div class="flex items-center gap-4 rounded-2xl border border-teal-100 bg-gradient-to-l from-[#e7f7f4] to-white p-4 lg:gap-6 lg:p-5 dark:border-teal-900 dark:from-[#193b3c] dark:to-[#102629]">
              <div class="flex min-w-0 flex-1 items-start gap-3">
                <span class="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-teal-700 shadow-sm dark:bg-[#143134] dark:text-teal-300 lg:size-14">
                  <CategoryMenuIcon :name="activeCategory.name" class="size-8" />
                </span>
                <div class="min-w-0 flex-1">
                  <h2 class="wrap-anywhere text-lg font-black leading-8 text-slate-900 lg:text-2xl dark:text-white">{{ activeCategory.name }}</h2>
                  <NuxtLink :to="categoryLink(activeCategory)" class="mt-2 inline-flex items-center gap-1.5 rounded-lg text-sm font-bold text-teal-800 hover:text-teal-600 focus-visible:outline-2 focus-visible:outline-teal-500 dark:text-teal-300" @click="close">
                    مشاهده {{ allLabel }} این دسته
                    <UIcon name="i-heroicons-arrow-left" class="size-4 shrink-0" />
                  </NuxtLink>
                </div>
              </div>
              <div v-if="activeCategory.imageUrl && failedImageId !== activeCategory.id" class="size-24 shrink-0 overflow-hidden rounded-2xl bg-white lg:size-28 dark:bg-[#143134]">
                <img :src="activeCategory.imageUrl" alt="" class="size-full object-contain" @error="failedImageId = activeCategory.id" />
              </div>
              <div v-else-if="activeArtwork" class="size-24 shrink-0 rounded-2xl bg-white lg:size-28 dark:bg-[#143134]" :style="activeArtwork" aria-hidden="true" />
            </div>

            <div v-if="activeCategory.children?.length" class="mt-5 grid grid-cols-2 items-start gap-x-4 gap-y-5 lg:grid-cols-3 lg:gap-x-5">
              <section v-for="group in activeCategory.children" :key="group.id" class="min-w-0">
                <NuxtLink :to="categoryLink(group)" class="flex min-w-0 items-center gap-2 rounded-xl bg-[#e7f7f4] px-3 py-2.5 text-sm font-extrabold leading-6 text-[#075e5a] hover:bg-[#ccefeb] focus-visible:outline-2 focus-visible:outline-teal-500 dark:bg-[#214b4b] dark:text-teal-100 dark:hover:bg-[#285c5d]" @click="close">
                  <CategoryMenuIcon :name="group.name" class="size-5 shrink-0 text-teal-700 dark:text-teal-300" />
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
        <NuxtLink :to="basePath" class="flex items-center gap-3 rounded-xl bg-teal-50 p-4 font-bold text-teal-800 hover:bg-teal-100 dark:bg-teal-950 dark:text-teal-200" @click="close">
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
  scrollbar-color: #75c4bf transparent;
  scrollbar-gutter: stable;
}

.menu-scroll::-webkit-scrollbar {
  width: 7px;
}

.menu-scroll::-webkit-scrollbar-thumb {
  background: #75c4bf;
  border-radius: 999px;
}
</style>
