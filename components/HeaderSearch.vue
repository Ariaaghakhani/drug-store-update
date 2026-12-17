<template>
  <div ref="root" class="relative" :class="{ 'w-full': banner }">
    <UTooltip
      v-if="!banner"
      text="جست‌وجوی دارو و محصولات"
      arrow
      :ui="{ content: 'z-[70] h-auto rounded-lg bg-teal-950 px-3 py-1.5 text-xs font-medium text-white shadow-lg ring-0', arrow: 'fill-teal-950' }"
    >
      <button
        type="button"
        class="h-10 w-10 md:w-56 lg:w-64 flex items-center justify-between px-3 rounded-xl border border-gray-200 dark:border-gray-600 text-teal-700 dark:text-teal-300 hover:text-teal-500 dark:hover:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950 transition-all"
        aria-label="جستجو"
        :aria-expanded="open"
        @click="toggle"
      >
        <span class="hidden md:block text-sm truncate">جست‌وجوی دارو و محصولات</span><UIcon :name="open ? 'i-heroicons-x-mark' : 'i-heroicons-magnifying-glass'" class="w-5 h-5" />
      </button>
    </UTooltip>

    <form v-else role="search" class="flex h-12 items-center gap-2 rounded-full border border-gray-300 bg-white px-4 text-slate-700 focus-within:ring-2 focus-within:ring-teal-500 dark:border-slate-500 dark:bg-gray-900 dark:text-slate-100" @submit.prevent="submit">
      <button type="submit" class="grid size-8 shrink-0 place-items-center rounded-full" aria-label="جست‌وجو">
        <UIcon name="i-heroicons-magnifying-glass" class="size-6" aria-hidden="true" />
      </button>
      <input
        v-model="query"
        type="search"
        class="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-600 dark:placeholder:text-slate-300"
        placeholder="جست‌وجوی دارو و محصولات"
        aria-label="جست‌وجوی دارو و محصولات"
        autocomplete="off"
        enterkeyhint="search"
        @focus="open = true"
        @input="open = true"
        @keydown.esc="close"
      />
    </form>

    <Transition name="search-pop">
      <div
        v-if="open && (!banner || text.length >= MIN_CHARS)"
        :class="banner ? 'absolute inset-x-0 top-full mt-2' : 'fixed inset-x-4 top-18 sm:absolute sm:inset-x-auto sm:top-full sm:end-0 sm:mt-2 sm:w-96'"
        class="z-50 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-xl p-3 font-storefront"
        dir="rtl"
      >
        <form v-if="!banner" @submit.prevent="submit">
          <UInput
            ref="input"
            v-model="query"
            size="lg"
            class="w-full"
            icon="i-heroicons-magnifying-glass"
            placeholder="جستجوی دارو یا محصول..."
            autocomplete="off"
            enterkeyhint="search"
            @keydown.esc="close"
          />
        </form>

        <div class="space-y-1 min-h-14" :class="{ 'mt-3': !banner }">
          <!-- Nothing typed yet, or too short for BACK to suggest -->
          <p v-if="text.length < MIN_CHARS" class="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
            نام دارو یا محصول را بنویسید
          </p>

          <!-- Loading (first search only; later ones keep the current rows) -->
          <template v-else-if="loading && results.length === 0">
            <USkeleton v-for="i in 3" :key="i" class="h-14 w-full rounded-xl" />
          </template>

          <!-- Nothing found -->
          <div v-else-if="results.length === 0 && !failed" class="text-center py-4">
            <UIcon
              name="i-heroicons-magnifying-glass"
              class="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2"
            />
            <p class="text-sm font-bold text-gray-900 dark:text-white">محصولی یافت نشد</p>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">عبارت دیگری را امتحان کنید</p>
          </div>

          <!-- Top 5 -->
          <template v-else-if="results.length > 0">
            <NuxtLink
              v-for="product in results"
              :key="product.id"
              :to="`/medications/${product.groupId ?? product.id}`"
              class="flex items-center gap-3 p-2 rounded-xl hover:bg-teal-50 dark:hover:bg-teal-950 transition-colors"
              :class="loading ? 'opacity-60' : ''"
              @click="close"
            >
              <div
                class="w-12 h-12 shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 flex items-center justify-center"
              >
                <img
                  v-if="product.imageUrl"
                  :src="product.imageUrl"
                  :alt="product.nameFa"
                  loading="lazy"
                  class="w-full h-full object-cover"
                />
                <UIcon v-else name="i-heroicons-cube" class="w-6 h-6 text-gray-300 dark:text-gray-600" />
              </div>
              <div class="min-w-0 flex-1">
                <p class="text-sm font-bold text-gray-900 dark:text-white line-clamp-1">{{ product.nameFa }}</p>
                <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                  {{ product.brand }}
                </p>
              </div>
            </NuxtLink>
          </template>
        </div>

        <!-- CTA: always below the list (results, nothing found, or failed) -->
        <UButton
          v-if="text.length >= MIN_CHARS"
          :to="ctaTo"
          color="neutral"
          variant="soft"
          block
          class="mt-3"
          trailing-icon="i-heroicons-arrow-left"
          @click="close"
        >
          {{ results.length > 0 || failed ? 'مشاهده همه نتایج' : 'مشاهده همه محصولات' }}
        </UButton>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

// Navbar search: the icon opens a panel with an input; typing (debounced) calls the light GET api/elastic/suggest (one
// suggestion per product, typo/prefix tolerant), each linking to its product page, with a CTA to the full listing
// underneath. BACK suggests nothing under 2 characters and rate-limits it (429), so errors stay silent: the list just
// empties and the CTA still opens the listing.
defineProps({ banner: Boolean })

const DEBOUNCE_MS = 300
const MIN_CHARS = 2
const LIMIT = 5

const { $api } = useNuxtApp()
const route = useRoute()
const router = useRouter()

const root = ref(null)
const input = ref(null)
const open = ref(false)
const query = ref('')
const results = ref([])
const loading = ref(false)
const failed = ref(false)

const text = computed(() => query.value.trim())
// with results: the full result list for this text; with none: the plain listing
const ctaTo = computed(() =>
  results.value.length > 0 || failed.value ? { path: '/medications', query: { search: text.value } } : '/medications'
)

let timer = null
let requestId = 0 // a slow older response must not replace a newer one

const search = async (value) => {
  const id = requestId
  try {
    const response = await $api.search.suggestGoods({ params: { q: value } })
    if (id !== requestId) return
    results.value = (response.data.data ?? []).slice(0, LIMIT)
  } catch {
    if (id !== requestId) return
    results.value = []
    failed.value = true
  } finally {
    if (id === requestId) loading.value = false
  }
}

watch(text, (value) => {
  clearTimeout(timer)
  requestId++
  failed.value = false
  if (value.length < MIN_CHARS) {
    results.value = []
    loading.value = false
    failed.value = false
    return
  }
  loading.value = true
  timer = setTimeout(() => search(value), DEBOUNCE_MS)
})

const close = () => {
  open.value = false
}

const toggle = async () => {
  open.value = !open.value
  if (open.value) {
    await nextTick()
    input.value?.inputRef?.focus?.()
  }
}

// Enter: go straight to the listing for what was typed
const submit = () => {
  if (!text.value) return
  router.push({ path: '/medications', query: { search: text.value } })
  close()
}

const onPointerDown = (event) => {
  if (open.value && root.value && !root.value.contains(event.target)) close()
}

onMounted(() => document.addEventListener('pointerdown', onPointerDown))
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  clearTimeout(timer)
})

// leaving the page closes the panel and resets the box
watch(
  () => route.fullPath,
  () => {
    close()
    query.value = ''
  }
)
</script>

<style scoped>
.search-pop-enter-active,
.search-pop-leave-active {
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

.search-pop-enter-from,
.search-pop-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
