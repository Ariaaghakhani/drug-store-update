<template>
  <div class="space-y-4">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="text-xl font-black text-gray-900 dark:text-white">
          داشبورد <span class="text-brand-500 dark:text-brand-400">من</span>
        </h1>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">سفارش‌ها، نسخه‌ها و خریدهای تکراری شما</p>
      </div>
      <nav aria-label="دسترسی سریع" class="flex flex-wrap gap-2">
        <UButton v-if="prescriptionEnabled" to="/panel/prescriptions/new" color="primary" icon="i-heroicons-document-plus">
          ثبت نسخه
        </UButton>
        <UButton to="/panel/orders" color="neutral" variant="soft" icon="i-heroicons-shopping-bag">
          سفارش‌های من
        </UButton>
        <UButton to="/medications" color="neutral" variant="soft" icon="i-heroicons-magnifying-glass">
          خرید محصولات
        </UButton>
      </nav>
    </div>

    <DashboardStats
      :pending-count="stats?.pendingCount ?? 0"
      :completed-count="stats?.completedCount ?? 0"
      :total-spent="stats?.totalSpent ?? 0"
      :loading="statsPending"
    />

    <OrderTracking
      :orders="orders ?? []"
      :loading="ordersPending"
      @track="handleTrackOrder"
      @view-all="handleTrackOrder"
      @shop="router.push('/medications')"
    />

    <PrescriptionsList
      :prescriptions="prescriptions ?? []"
      :loading="prescriptionsPending"
      @upload="handleUploadPrescription"
    />

    <ReorderGrid
      :items="reorderItems ?? []"
      :loading="reorderPending"
      @add="handleReorder"
    />
  </div>
</template>

<script setup>
import DashboardStats from '@/components/dashboard/customer/DashboardStats.vue'
import OrderTracking from '@/components/dashboard/customer/OrderTracking.vue'
import PrescriptionsList from '@/components/dashboard/customer/PrescriptionsList.vue'
import ReorderGrid from '@/components/dashboard/customer/ReorderGrid.vue'
import { useCustomerDashboard } from '@/composables/useCustomerDashboard'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
const router = useRouter()
const toast = useToast()
const { prescriptionEnabled } = useStoreProfile()

const {
  stats,
  statsPending,
  orders,
  ordersPending,
  prescriptions,
  prescriptionsPending,
  reorderItems,
  reorderPending,
} = useCustomerDashboard()

const handleReorder = (item) => {
  cartStore.addItem({ ...item, quantity: 1, inStock: true })
  toast.add({
    title: 'به سبد خرید اضافه شد',
    description: item.nameFa,
    color: 'success',
  })
}

const handleTrackOrder = () => {
  router.push('/panel/orders')
}

const handleUploadPrescription = () => {
  router.push('/panel/prescriptions/new')
}
</script>
