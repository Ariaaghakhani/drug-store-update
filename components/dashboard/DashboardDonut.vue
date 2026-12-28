<template>
  <UCard :ui="{ body: 'p-5' }" class="min-w-0">
    <h2 class="mb-4 text-sm font-bold text-gray-950 dark:text-white">{{ title }}</h2>
    <USkeleton v-if="loading" class="mx-auto size-36 rounded-full" />
    <p v-else-if="!total" class="py-12 text-center text-sm text-gray-500 dark:text-gray-400">داده‌ای برای نمایش وجود ندارد</p>
    <div v-else class="flex flex-wrap items-center justify-center gap-6">
      <div class="grid size-36 shrink-0 place-items-center rounded-full" :style="{ background: gradient }" role="img" :aria-label="summaryLabel">
        <div class="grid size-24 place-items-center rounded-full bg-white text-center dark:bg-gray-900">
          <div>
            <p class="text-xl font-black text-gray-950 dark:text-white">{{ centerValue ?? total.toLocaleString('fa-IR') }}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">{{ centerLabel }}</p>
          </div>
        </div>
      </div>
      <ul class="min-w-32 space-y-3">
        <li v-for="segment in visibleSegments" :key="segment.label" class="flex items-center justify-between gap-4 text-xs">
          <span class="flex items-center gap-2 text-gray-700 dark:text-gray-300">
            <span class="size-2.5 shrink-0 rounded-full" :style="{ background: segment.color }" />
            {{ segment.label }}
          </span>
          <strong class="text-gray-950 dark:text-white">{{ Number(segment.value).toLocaleString('fa-IR') }}</strong>
        </li>
      </ul>
    </div>
  </UCard>
</template>

<script setup>
const props = defineProps({
  title: { type: String, required: true },
  segments: { type: Array, default: () => [] },
  centerLabel: { type: String, default: '' },
  centerValue: { type: String, default: null },
  loading: { type: Boolean, default: false },
})

const colorMode = useColorMode()

const visibleSegments = computed(() => props.segments.filter((segment) => Number(segment.value) > 0))
const total = computed(() => visibleSegments.value.reduce((sum, segment) => sum + Number(segment.value), 0))

const gradient = computed(() => {
  let start = 0
  const stops = visibleSegments.value.map((segment) => {
    const end = start + Number(segment.value) / total.value * 100
    const stop = `${segment.color} ${start.toFixed(2)}% ${end.toFixed(2)}%`
    start = end
    return stop
  })
  return stops.length ? `conic-gradient(${stops.join(', ')})` : (colorMode.value === 'dark' ? '#374151' : '#e5e7eb')
})

const summaryLabel = computed(() =>
  `${props.title}: ${visibleSegments.value.map((segment) => `${segment.label} ${Number(segment.value).toLocaleString('fa-IR')}`).join('، ')}`
)
</script>
