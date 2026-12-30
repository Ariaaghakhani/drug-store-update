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
      :class="customer ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4'"
    >
      <li v-for="item in tiles" :key="item.key">
        <NuxtLink
          :to="item.to"
          class="group flex h-full items-center gap-3 rounded-2xl border border-gray-200 bg-white transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-brand-500"
          :class="customer ? 'min-h-20 p-4' : 'min-h-16 p-3'"
        >
          <span
            class="grid shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white dark:bg-brand-900/40 dark:text-brand-300 dark:group-hover:bg-brand-500 dark:group-hover:text-white"
            :class="customer ? 'size-12' : 'size-10'"
          >
            <UIcon :name="item.icon" :class="customer ? 'size-6' : 'size-5'" aria-hidden="true" />
          </span>
          <span class="min-w-0 flex-1 truncate font-bold text-gray-900 dark:text-white" :class="customer ? 'text-base' : 'text-sm'">{{ item.label }}</span>
          <UIcon name="i-heroicons-chevron-left" class="size-4 shrink-0 text-gray-300 transition-colors group-hover:text-brand-500 ltr:-scale-x-100 dark:text-gray-600" aria-hidden="true" />
        </NuxtLink>
      </li>
      <li v-if="logout">
        <button
          type="button"
          class="group flex size-full items-center gap-3 rounded-2xl border border-gray-200 bg-white text-start transition-all hover:-translate-y-0.5 hover:border-error/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-gray-800 dark:bg-gray-900"
          :class="customer ? 'min-h-20 p-4' : 'min-h-16 p-3'"
          @click="logout()"
        >
          <span
            class="grid shrink-0 place-items-center rounded-xl bg-error/10 text-error transition-colors group-hover:bg-error group-hover:text-white"
            :class="customer ? 'size-12' : 'size-10'"
          >
            <UIcon name="i-heroicons-arrow-right-on-rectangle" :class="customer ? 'size-6' : 'size-5'" aria-hidden="true" />
          </span>
          <span class="min-w-0 flex-1 font-bold text-gray-900 dark:text-white" :class="customer ? 'text-base' : 'text-sm'">خروج از حساب</span>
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
const STAFF_LIMIT = 7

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
