<template>
  <UCard :ui="{ body: 'p-5' }" class="min-w-0">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
      <h2 class="text-sm font-bold text-gray-950 dark:text-white">{{ title }}</h2>
      <span v-if="caption" class="text-xs text-gray-500 dark:text-gray-400">{{ caption }}</span>
    </div>
    <div v-if="loading" class="space-y-4">
      <USkeleton v-for="i in 5" :key="i" class="h-8 w-full" />
    </div>
    <p v-else-if="!rows.length" class="py-10 text-center text-sm text-gray-500 dark:text-gray-400">{{ emptyText }}</p>
    <ol v-else class="space-y-3.5">
      <li v-for="row in rows" :key="row.key" class="space-y-1.5">
        <div class="flex items-center justify-between gap-3 text-xs">
          <span class="min-w-0 truncate text-gray-900 dark:text-gray-200">{{ row.label }}</span>
          <span class="shrink-0 font-semibold text-gray-700 dark:text-gray-300">{{ row.display }}</span>
        </div>
        <div class="h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
          <div class="h-full rounded-full" :class="barClass" :style="{ width: row.width }" />
        </div>
      </li>
    </ol>
  </UCard>
</template>

<script setup>
const props = defineProps({
  title: { type: String, required: true },
  caption: { type: String, default: '' },
  items: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  emptyText: { type: String, default: 'داده‌ای برای نمایش وجود ندارد' },
  tone: { type: String, default: 'brand' },
  limit: { type: Number, default: 5 },
})

const barClass = computed(() => props.tone === 'warning' ? 'bg-orange-500 dark:bg-orange-400' : 'bg-brand-500 dark:bg-brand-400')

const rows = computed(() => {
  const items = props.items.slice(0, props.limit)
  const max = Math.max(1, ...items.map((item) => Number(item.value) || 0))
  return items.map((item, index) => ({
    key: item.key ?? index,
    label: item.label,
    display: item.display ?? Number(item.value || 0).toLocaleString('fa-IR'),
    width: `${Math.max(2, Math.round((Number(item.value) || 0) / max * 100))}%`,
  }))
})
</script>
