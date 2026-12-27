<template>
  <UCard v-if="location" id="store-location" :ui="{ body: 'p-0 sm:p-0' }" class="overflow-hidden">
    <iframe
      :src="embedUrl"
      title="نقشهٔ فروشگاه"
      class="w-full h-64 border-0"
      loading="lazy"
      referrerpolicy="no-referrer"
    />
    <div class="p-4 sm:p-5">
      <div class="flex items-center gap-2 mb-1">
        <UIcon name="i-heroicons-map-pin" class="w-5 text-brand-500 dark:text-brand-400" />
        <h2 class="text-base font-black text-gray-900 dark:text-white">نشانی فروشگاه</h2>
      </div>
      <p v-if="location.address" class="mb-2 whitespace-pre-line text-sm text-gray-700 dark:text-gray-300">{{ location.address }}</p>
      <p class="text-sm text-gray-500 dark:text-gray-400 mb-4">برای مسیریابی یکی از برنامه‌های نقشه را انتخاب کنید.</p>
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="item in directions"
          :key="item.key"
          :to="item.url"
          target="_blank"
          rel="noopener"
          color="neutral"
          variant="outline"
          icon="i-heroicons-map"
        >
          {{ item.label }}
        </UButton>
      </div>
    </div>
  </UCard>
</template>

<script setup>
const { profile } = useStoreProfile()
const location = computed(() => profile.value?.location ?? null)

const embedUrl = computed(() => {
  const { latitude, longitude } = location.value
  const lat = Number(latitude)
  const lng = Number(longitude)
  const bbox = [lng - 0.004, lat - 0.0025, lng + 0.004, lat + 0.0025]
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox.join(',')}&layer=mapnik&marker=${lat},${lng}`
})

const directions = computed(() => {
  const links = location.value?.directions
  return [
    { key: 'neshan', label: 'نشان', url: links?.neshan },
    { key: 'googleMaps', label: 'گوگل مپ', url: links?.googleMaps },
    { key: 'waze', label: 'ویز', url: links?.waze },
  ].filter(({ url }) => url)
})
</script>
