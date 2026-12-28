<template>
  <section aria-label="دسترسی سریع" class="space-y-4">
    <p v-if="customer" class="text-sm leading-7 text-gray-600 dark:text-gray-400">
      از پیشخوان حساب کاربری می‌توانید
      <NuxtLink to="/panel/orders" class="font-medium text-brand-700 hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200">آخرین سفارش‌ها</NuxtLink>
      را ببینید، به‌راحتی
      <NuxtLink to="/panel/address" class="font-medium text-brand-700 hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200">نشانی‌های ارسال</NuxtLink>
      را مدیریت کنید و
      <NuxtLink to="/panel/profile" class="font-medium text-brand-700 hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200">اطلاعات حساب</NuxtLink>
      و
      <NuxtLink to="/panel/security" class="font-medium text-brand-700 hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200">رمز عبور</NuxtLink>
      را تغییر دهید.
    </p>

    <ul
      class="grid gap-3"
      :class="customer ? 'grid-cols-2 sm:grid-cols-3 sm:gap-4' : 'grid-cols-2 sm:grid-cols-4 xl:grid-cols-6'"
    >
      <li v-for="item in tiles" :key="item.key">
        <NuxtLink
          :to="item.to"
          class="group flex h-full flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white text-center transition-colors hover:border-brand-300 hover:bg-brand-50/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-brand-500 dark:hover:bg-brand-900/20"
          :class="customer ? 'min-h-32 p-5 sm:min-h-36' : 'min-h-24 p-4'"
        >
          <UIcon
            :name="item.icon"
            class="text-gray-400 transition-colors group-hover:text-brand-600 dark:text-gray-500 dark:group-hover:text-brand-400"
            :class="customer ? 'size-12 sm:size-14' : 'size-8'"
            aria-hidden="true"
          />
          <span class="text-sm font-bold text-gray-900 dark:text-white" :class="customer && 'sm:text-base'">{{ item.label }}</span>
        </NuxtLink>
      </li>
      <li v-if="logout">
        <button
          type="button"
          class="group flex size-full flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 text-center transition-colors hover:border-brand-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 dark:border-gray-800 dark:bg-gray-800/60 dark:hover:border-brand-500"
          :class="customer ? 'min-h-32 p-5 sm:min-h-36' : 'min-h-24 p-4'"
          @click="logout()"
        >
          <UIcon
            name="i-heroicons-arrow-right-on-rectangle"
            class="text-brand-600 dark:text-brand-400"
            :class="customer ? 'size-12 sm:size-14' : 'size-8'"
            aria-hidden="true"
          />
          <span class="text-sm font-bold text-gray-900 dark:text-white" :class="customer && 'sm:text-base'">خروج</span>
        </button>
      </li>
    </ul>
  </section>
</template>

<script setup>
const props = defineProps({
  customer: { type: Boolean, default: false },
})

const CUSTOMER_KEYS = ['orders', 'addresses', 'profile', 'tickets', 'wishlist', 'prescriptions', 'wallet', 'returns']
const CUSTOMER_LABELS = { orders: 'سفارش‌ها', addresses: 'نشانی‌ها', profile: 'اطلاعات حساب کاربری', tickets: 'تیکت‌های پشتیبانی', wishlist: 'علاقه‌مندی‌ها' }
const STAFF_HIDDEN = new Set(['dashboard', 'notifications', 'security', 'profile'])
const STAFF_LIMIT = 11

const { getMenuItems } = useUserPanelTabs()
const logout = inject('panelLogout', null)

const tiles = computed(() => {
  const items = getMenuItems()
  if (props.customer) {
    const byKey = new Map(items.map((item) => [item.key, item]))
    return CUSTOMER_KEYS
      .map((key) => byKey.get(key))
      .filter(Boolean)
      .slice(0, logout ? 5 : 6)
      .map((item) => ({ ...item, label: CUSTOMER_LABELS[item.key] ?? item.label }))
  }
  return items.filter((item) => !STAFF_HIDDEN.has(item.key) && item.to).slice(0, STAFF_LIMIT)
})
</script>
