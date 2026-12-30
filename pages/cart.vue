<template>
  <div>
    <UContainer>
      <div class="space-y-6 py-6 sm:py-8">
        <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h1 class="text-2xl font-black text-gray-900 sm:text-3xl dark:text-white">
            سبد <span class="text-brand-500 dark:text-brand-400">خرید</span>
          </h1>
          <p v-if="cartStore.hasItems" class="text-sm text-gray-500 dark:text-gray-400">
            {{ formatCount(cartStore.items.length) }} محصول، {{ formatCount(cartStore.itemCount) }} عدد
          </p>
        </div>

        <div v-if="!cartStore.hasItems" class="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center dark:border-gray-800 dark:bg-gray-900">
          <UIcon
            name="i-heroicons-shopping-cart"
            class="mx-auto mb-5 size-20 text-gray-300 dark:text-gray-600"
          />
          <h2 class="mb-2 text-xl font-bold text-gray-900 dark:text-white">
            سبد خرید شما خالی است
          </h2>
          <p class="mb-6 text-gray-600 dark:text-gray-400">
            محصولی به سبد خرید اضافه نکرده‌اید
          </p>
          <UButton
            size="xl"
            color="primary"
            to="/medications"
            icon="i-heroicons-shopping-bag"
          >
            مشاهده محصولات
          </UButton>
        </div>

        <div v-else class="grid items-start gap-6 lg:grid-cols-3">
          <section aria-label="محصولات سبد خرید" class="overflow-hidden rounded-2xl border border-gray-200 bg-white lg:col-span-2 dark:border-gray-800 dark:bg-gray-900">
            <article
              v-for="item in cartStore.items"
              :key="item.id"
              class="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-gray-100 p-4 last:border-b-0 sm:p-5 dark:border-gray-800"
            >
              <div class="grid size-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-gray-50 sm:size-24 dark:bg-gray-800">
                <img v-if="item.image" :src="item.image" :alt="item.nameFa || 'محصول'" loading="lazy" class="size-full object-contain p-1.5" />
                <UIcon v-else name="i-heroicons-cube" class="size-10 text-gray-300 dark:text-gray-600" aria-hidden="true" />
              </div>

              <div class="min-w-0 flex-1 basis-40 space-y-1">
                <h2 class="line-clamp-2 text-base font-bold leading-7 text-gray-900 dark:text-white">
                  {{ item.nameFa || item.nameEn || 'محصول' }}
                </h2>
                <p v-if="item.nameEn && item.nameFa" dir="ltr" class="truncate text-end text-xs text-gray-500 dark:text-gray-400">
                  {{ item.nameEn }}
                </p>
                <p class="text-xs text-gray-500 dark:text-gray-400">
                  هر عدد {{ formatPrice(item.price) }}
                </p>
              </div>

              <div class="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end sm:gap-5">
                <div role="group" :aria-label="`تعداد ${item.nameFa || 'محصول'}`" class="flex items-center rounded-xl border border-gray-300 dark:border-gray-700">
                  <button type="button" aria-label="افزایش تعداد" class="grid size-10 place-items-center rounded-xl text-brand-700 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600 dark:text-brand-300 dark:hover:bg-brand-900/40" @click="increaseQuantity(item.id)">
                    <UIcon name="i-heroicons-plus" class="size-5" aria-hidden="true" />
                  </button>
                  <output aria-live="polite" class="min-w-7 text-center font-semibold tabular-nums text-gray-900 dark:text-white">{{ formatCount(item.quantity) }}</output>
                  <button type="button" :aria-label="item.quantity > 1 ? 'کاهش تعداد' : 'حذف از سبد'" class="grid size-10 place-items-center rounded-xl text-brand-700 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600 dark:text-brand-300 dark:hover:bg-brand-900/40" @click="decreaseQuantity(item.id)">
                    <UIcon :name="item.quantity > 1 ? 'i-heroicons-minus' : 'i-heroicons-trash'" class="size-5" aria-hidden="true" />
                  </button>
                </div>

                <p class="min-w-28 text-end text-base font-black text-gray-900 dark:text-white">
                  {{ formatCount(item.price * item.quantity) }}
                  <span class="text-xs font-medium">تومان</span>
                </p>

                <UButton
                  color="neutral"
                  variant="ghost"
                  icon="i-heroicons-trash"
                  square
                  :aria-label="`حذف ${item.nameFa || 'محصول'} از سبد`"
                  @click="removeItem(item.id)"
                />
              </div>
            </article>
          </section>

          <aside class="space-y-4 lg:sticky lg:top-24">
            <div class="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
              <h2 class="text-lg font-black text-gray-900 dark:text-white">
                خلاصه سفارش
              </h2>
              <dl class="space-y-3 text-sm">
                <div class="flex justify-between gap-3">
                  <dt class="text-gray-600 dark:text-gray-400">قیمت کالاها ({{ formatCount(cartStore.itemCount) }})</dt>
                  <dd class="font-bold text-gray-900 dark:text-white">{{ formatPrice(cartStore.subtotal) }}</dd>
                </div>
                <div class="flex justify-between gap-3">
                  <dt class="text-gray-600 dark:text-gray-400">هزینه ارسال</dt>
                  <dd class="text-xs text-gray-500 dark:text-gray-400">در مرحله‌ی بعد محاسبه می‌شود</dd>
                </div>
              </dl>
              <div class="flex items-baseline justify-between gap-3 border-t border-dashed border-gray-300 pt-4 dark:border-gray-700">
                <span class="font-bold text-gray-900 dark:text-white">جمع سبد</span>
                <span class="text-2xl font-black text-gray-900 dark:text-white">
                  {{ formatCount(cartStore.total) }}
                  <span class="text-sm font-medium">تومان</span>
                </span>
              </div>
              <UButton
                block
                size="xl"
                color="primary"
                icon="i-heroicons-shopping-bag"
                class="rounded-xl"
                :disabled="!orderingEnabled"
                @click="handleCheckout"
              >
                {{ orderingEnabled ? 'ادامه خرید' : 'سفارش آنلاین بسته است' }}
              </UButton>
              <p class="flex items-center justify-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                <UIcon name="i-heroicons-shield-check" class="size-4" aria-hidden="true" />
                پرداخت امن
              </p>
            </div>

            <div class="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-sm dark:border-gray-800 dark:bg-gray-900">
              <UIcon name="i-heroicons-chat-bubble-left-right" class="size-5 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
              <p class="leading-7 text-gray-600 dark:text-gray-400">
                درباره داروهای سبدتان سؤالی دارید؟
                <NuxtLink to="/contact" class="font-bold text-brand-700 hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200">از داروساز بپرسید</NuxtLink>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </UContainer>

    <AuthModal v-model="showAuthModal" @authenticated="handleAuthenticated" />
    <CheckoutModal v-model:open="isCheckoutModalOpen" />
  </div>
</template>

<script setup>
import { useCartStore } from '~/stores/cart'

const app = useNuxtApp()
const { orderingEnabled } = useStoreProfile()
const cartStore = useCartStore()
const toast = useToast()
const { formatPrice, formatCount } = useFormat()

const showAuthModal = ref(false)

const isCheckoutModalOpen = ref(false)

function handleCheckout() {
  if (app.$auth.loggedIn) {
    proceedToCheckout()
  } else {
    return navigateTo('/login?redirect=/cart')
  }
}

function handleAuthenticated() {
  showAuthModal.value = false
  proceedToCheckout()
}

// The checkout modal loads its addresses and quote when it opens
function proceedToCheckout() {
  isCheckoutModalOpen.value = true
}

function increaseQuantity(productId) {
  const item = cartStore.items.find((i) => i.id === productId)
  if (item) {
    cartStore.updateQuantity(productId, item.quantity + 1)
  }
}

function decreaseQuantity(productId) {
  const item = cartStore.items.find((i) => i.id === productId)
  if (item && item.quantity > 0) {
    cartStore.updateQuantity(productId, item.quantity - 1)
  }
}

function removeItem(productId) {
  cartStore.removeItem(productId)
  toast.add({
    title: 'از سبد خرید حذف شد',
    icon: 'i-heroicons-trash',
    color: 'error',
  })
}

useHead({
  title: 'سبد خرید | داروخانه آنلاین',
})
</script>
