<template>
  <UCard :ui="{ body: 'p-5' }" class="min-w-0">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
      <h2 class="text-sm font-bold text-gray-950 dark:text-white">{{ title }}</h2>
      <span v-if="caption" class="text-xs text-gray-500 dark:text-gray-400">{{ caption }}</span>
    </div>
    <USkeleton v-if="loading" class="h-48 w-full" />
    <p v-else-if="!columns.length" class="py-16 text-center text-sm text-gray-500 dark:text-gray-400">داده‌ای برای نمایش وجود ندارد</p>
    <template v-else>
      <div class="relative h-48">
        <ol class="flex h-full items-end gap-1 overflow-hidden sm:gap-1.5" :aria-label="title">
          <li v-for="column in columns" :key="column.key" class="flex h-full min-w-0 flex-1 flex-col justify-end">
            <span
              class="block w-full rounded-t-md bg-brand-200 dark:bg-brand-800"
              :style="{ height: column.height }"
              :title="`${column.label}: ${column.display}${column.lineDisplay ? ' · ' + column.lineDisplay : ''}`"
            />
            <span class="sr-only">{{ column.label }}: {{ column.display }}{{ column.lineDisplay ? `، ${column.lineDisplay}` : '' }}</span>
          </li>
        </ol>
        <svg v-if="hasLine" viewBox="0 0 100 100" preserveAspectRatio="none" class="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
          <polyline :points="linePoints" fill="none" class="stroke-brand-700 dark:stroke-brand-300" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" />
        </svg>
      </div>
      <div class="mt-2 flex justify-between gap-2 text-xs text-gray-500 dark:text-gray-400">
        <span>{{ columns[0].label }}</span>
        <span v-if="columns.length > 2">{{ columns[Math.floor(columns.length / 2)].label }}</span>
        <span>{{ columns[columns.length - 1].label }}</span>
      </div>
      <div class="mt-3 flex flex-wrap gap-4 text-xs text-gray-600 dark:text-gray-400">
        <span class="flex items-center gap-1.5"><span class="size-2.5 rounded-sm bg-brand-200 dark:bg-brand-800" />{{ valueLabel }}</span>
        <span v-if="hasLine" class="flex items-center gap-1.5"><span class="h-0.5 w-4 rounded-full bg-brand-700 dark:bg-brand-300" />{{ lineLabel }}</span>
      </div>
    </template>
  </UCard>
</template>

<script setup>
const props = defineProps({
  title: { type: String, required: true },
  caption: { type: String, default: '' },
  labels: { type: Array, default: () => [] },
  values: { type: Array, default: () => [] },
  lineValues: { type: Array, default: () => [] },
  valueLabel: { type: String, default: '' },
  lineLabel: { type: String, default: '' },
  formatValue: { type: Function, default: (value) => Number(value || 0).toLocaleString('fa-IR') },
  formatLine: { type: Function, default: (value) => Number(value || 0).toLocaleString('fa-IR') },
  loading: { type: Boolean, default: false },
})

const hasLine = computed(() => props.lineValues.length === props.labels.length && props.labels.length > 1)

const columns = computed(() => {
  const values = props.labels.map((_, index) => Number(props.values[index] ?? 0))
  const max = Math.max(1, ...values)
  return props.labels.map((label, index) => ({
    key: `${label}-${index}`,
    label,
    display: props.formatValue(values[index]),
    lineDisplay: hasLine.value ? props.formatLine(props.lineValues[index]) : '',
    height: `${Math.max(2, Math.round(values[index] / max * 100))}%`,
  }))
})

const linePoints = computed(() => {
  const values = props.lineValues.map((value) => Number(value ?? 0))
  const max = Math.max(1, ...values)
  const count = values.length
  return values
    .map((value, index) => {
      const x = ((count - 1 - index) + 0.5) / count * 100
      const y = 100 - value / max * 92
      return `${x.toFixed(2)},${y.toFixed(2)}`
    })
    .join(' ')
})
</script>
