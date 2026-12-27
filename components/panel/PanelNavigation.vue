<template>
  <nav aria-label="منوی پنل" class="space-y-2">
    <ul v-if="topLinks.length" class="space-y-0.5">
      <li v-for="item in topLinks" :key="item.id">
        <NuxtLink
          :to="item.to"
          :class="[linkClass, item === activeItem && activeLinkClass]"
          :aria-current="item === activeItem ? 'page' : undefined"
          @click="$emit('select')"
        >
          <UIcon :name="item.icon" aria-hidden="true" class="size-4 shrink-0" />
          <span class="min-w-0 flex-1 truncate">{{ item.label }}</span>
          <UBadge v-if="item.badge !== undefined" color="neutral" variant="subtle" size="xs">
            {{ item.badge }}
          </UBadge>
        </NuxtLink>
      </li>
    </ul>

    <ul v-if="groups.length" class="space-y-1 border-t border-gray-200 pt-2 dark:border-gray-800">
      <li v-for="group in groups" :key="group.key">
        <button
          type="button"
          class="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-start text-sm font-medium transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-brand-500 dark:hover:bg-gray-800"
          :class="activeGroup === group.key
            ? 'text-brand-700 dark:text-brand-300'
            : 'text-gray-700 dark:text-gray-300'"
          :aria-expanded="openGroup === group.key"
          :aria-controls="`${navigationId}-${group.key}`"
          @click="toggleGroup(group.key)"
        >
          <UIcon :name="group.icon" aria-hidden="true" class="size-4 shrink-0" />
          <span class="min-w-0 flex-1">{{ group.label }}</span>
          <UIcon
            name="i-heroicons-chevron-down"
            aria-hidden="true"
            class="size-3.5 shrink-0 text-gray-400 transition-transform motion-reduce:transition-none"
            :class="{ 'rotate-180': openGroup === group.key }"
          />
        </button>
        <ul
          v-show="openGroup === group.key"
          :id="`${navigationId}-${group.key}`"
          class="ms-5 mt-1 space-y-0.5 border-s border-gray-200 ps-1.5 dark:border-gray-700"
        >
          <li v-for="item in group.items" :key="item.id">
            <NuxtLink
              :to="item.to"
              :class="[linkClass, item === activeItem && activeLinkClass]"
              :aria-current="item === activeItem ? 'page' : undefined"
              @click="$emit('select')"
            >
              <UIcon :name="item.icon" aria-hidden="true" class="size-4 shrink-0" />
              <span class="min-w-0 flex-1 truncate">{{ item.label }}</span>
              <UBadge v-if="item.badge !== undefined" color="neutral" variant="subtle" size="xs">
                {{ item.badge }}
              </UBadge>
            </NuxtLink>
          </li>
        </ul>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { GROUP_LABELS } from '~/utils/panelMenus.js'

const props = defineProps({
  items: { type: Array, required: true },
  grouped: { type: Boolean, default: true },
})
defineEmits(['select'])

const route = useRoute()
const navigationId = useId()
const shortcutKeys = ['dashboard', 'orders', 'tasks']
const groupIcons = {
  sales: 'i-heroicons-shopping-bag',
  stock: 'i-heroicons-cube',
  content: 'i-heroicons-chat-bubble-left-right',
  insights: 'i-heroicons-chart-bar',
  workflow: 'i-heroicons-arrow-path-rounded-square',
  settings: 'i-heroicons-cog-6-tooth',
}
const linkClass = 'flex min-h-9 items-center gap-2.5 rounded-lg px-3 py-2 text-start text-sm text-gray-700 transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-brand-500 dark:text-gray-300 dark:hover:bg-gray-800'
const activeLinkClass = 'bg-brand-50 font-semibold !text-brand-700 dark:bg-brand-900/25 dark:!text-brand-300'

const topLinks = computed(() => {
  if (!props.grouped) return props.items
  return shortcutKeys.flatMap((key) => props.items.filter((item) => item.key === key))
})

const groups = computed(() => {
  if (!props.grouped) return []
  return Object.entries(GROUP_LABELS).flatMap(([key, label]) => {
    const items = props.items.filter((item) => !shortcutKeys.includes(item.key) && (item.group || 'settings') === key)
    return items.length ? [{ key, label, icon: groupIcons[key], items }] : []
  })
})

const activeItem = computed(() => {
  const path = route.path.replace(/\/$/, '')
  return props.items.reduce((active, item) => {
    if (path !== item.to && !path.startsWith(`${item.to}/`)) return active
    return !active || item.to.length > active.to.length ? item : active
  }, null)
})
const activeGroup = computed(() => groups.value.find((group) => group.items.includes(activeItem.value))?.key ?? null)

const toggledGroup = ref({ path: null, key: null })
const openGroup = computed(() =>
  toggledGroup.value.path === route.path ? toggledGroup.value.key : activeGroup.value
)

function toggleGroup(key) {
  toggledGroup.value = { path: route.path, key: openGroup.value === key ? null : key }
}
</script>
