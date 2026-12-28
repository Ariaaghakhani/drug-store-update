<template>
  <UContainer class="py-8">
    <h1 class="mb-6 text-3xl font-black text-gray-900 dark:text-white">همهٔ <span class="text-brand-500 dark:text-brand-400">برندها</span></h1>
    <div v-if="loading" class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      <USkeleton v-for="i in 10" :key="i" class="h-36 rounded-xl" />
    </div>
    <div v-else-if="error" class="text-center text-gray-600 dark:text-gray-300">
      دریافت برندها ناموفق بود
      <UButton variant="soft" class="ms-2" @click="refresh()">تلاش دوباره</UButton>
    </div>
    <div v-else-if="brands.length" class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      <NuxtLink v-for="brand in brands" :key="brand.id" :to="`/brands/${brand.id}`" class="flex min-h-36 flex-col items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white p-4 text-center transition-colors hover:border-brand-400 dark:border-gray-700 dark:bg-gray-800">
        <img v-if="brand.logoUrl" :src="brand.logoUrl" :alt="brand.name" loading="lazy" class="max-h-16 max-w-full object-contain" />
        <UIcon v-else name="i-heroicons-building-storefront" class="size-12 text-gray-400" aria-hidden="true" />
        <span class="font-bold text-gray-900 dark:text-white">{{ brand.name }}</span>
      </NuxtLink>
    </div>
    <p v-else class="text-center text-gray-600 dark:text-gray-300">برندی برای نمایش وجود ندارد.</p>
  </UContainer>
</template>

<script setup>
useHead({ title: 'همهٔ برندها | داروخانه آنلاین' })

const { $api } = useNuxtApp()
const { data, status, error, refresh } = useAsyncData(
  'storefront-all-brands',
  async () => (await $api.storefront.listBrands()).data.data ?? [],
  { server: false, default: () => [] }
)
const brands = computed(() => data.value ?? [])
const loading = computed(() => status.value === 'idle' || status.value === 'pending')
</script>
