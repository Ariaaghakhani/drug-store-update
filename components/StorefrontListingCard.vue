<template>
  <article
    class="flex min-w-0 rounded-2xl border border-[#DEE7E8] bg-white shadow-sm transition-shadow hover:shadow-md dark:border-[#2A3B37] dark:bg-[#18302D]"
    :class="horizontal ? 'min-h-36 items-center gap-3 p-3 sm:p-4' : 'min-h-72 flex-col p-2.5'"
  >
    <NuxtLink
      :to="productLink"
      class="relative block shrink-0 overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
      :class="[horizontal ? 'size-20 sm:size-24' : 'w-full h-36 sm:h-40', product.image ? 'bg-white' : 'bg-[#F0F4F3] dark:bg-gray-800']"
    >
      <img v-if="product.image" :src="product.image" :alt="product.nameFa" loading="lazy" class="size-full object-contain" />
      <div v-else class="grid size-full place-items-center">
        <UIcon name="i-heroicons-cube" class="size-10 text-brand-700/40 dark:text-brand-200/60" aria-hidden="true" />
      </div>
    </NuxtLink>

    <div class="flex min-w-0 flex-1 flex-col justify-between gap-2 text-right" :class="horizontal ? 'self-stretch' : 'px-1 pb-2 pt-2'">
      <div class="min-w-0">
        <NuxtLink :to="productLink" class="block rounded focus-visible:outline-2 focus-visible:outline-brand-600">
          <h3 class="line-clamp-2 break-words text-sm font-bold leading-6 text-[#102C28] hover:text-brand-700 dark:text-white dark:hover:text-brand-300">
            {{ product.nameFa || 'نام محصول' }}
          </h3>
        </NuxtLink>
        <p v-if="product.brandTitle" class="truncate text-xs text-gray-500 dark:text-gray-400">{{ product.brandTitle }}</p>
        <div class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span v-if="product.rating" class="inline-flex items-center gap-1 text-gray-700 dark:text-gray-200">
            <UIcon name="i-heroicons-star-solid" class="size-3.5 text-amber-400" />
            {{ Number(product.rating).toLocaleString('fa-IR', { maximumFractionDigits: 1 }) }}
          </span>
          <span v-if="product.isPrescriptionRequired" class="text-amber-800 dark:text-amber-300">نسخه‌دار</span>
          <span v-if="!product.inStock" class="font-medium text-error">ناموجود</span>
          <span v-else-if="product.minOrderQuantity > 1" class="text-gray-500">حداقل سفارش {{ formatCount(product.minOrderQuantity) }}</span>
          <span v-else-if="product.expiryLabel" class="text-amber-800 dark:text-amber-300">{{ product.expiryLabel }}</span>
          <span v-if="product.discountPercent > 0" class="font-bold text-rose-700 dark:text-rose-300">{{ formatCount(product.discountPercent) }}٪ تخفیف</span>
        </div>
      </div>

      <div class="mt-auto flex items-end justify-between gap-2">
        <div v-if="hasPrice" class="min-w-0">
          <del v-if="product.originalPrice > product.price" class="block text-xs text-gray-500 dark:text-gray-400">{{ formatPrice(product.originalPrice) }}</del>
          <p class="flex flex-wrap items-baseline gap-x-1 font-black text-[#102C28] dark:text-white">
            <span v-if="product.hasVariants" class="text-xs font-normal">از</span>
            <span>{{ formatCount(product.price) }}</span>
            <span class="text-xs font-normal">تومان</span>
          </p>
        </div>
        <span v-else class="text-xs text-gray-500 dark:text-gray-400">به‌زودی قیمت‌گذاری</span>
        <button
          v-if="product.inStock && hasPrice"
          type="button"
          :aria-label="(product.hasVariants ? 'انتخاب گزینه‌ها برای ' : 'افزودن به سبد خرید: ') + (product.nameFa || 'محصول')"
          class="grid size-10 shrink-0 place-items-center rounded-full bg-[#102C28] text-white transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:bg-brand-800"
          @click="$emit('addToCart', product)"
        >
          <UIcon name="i-heroicons-plus" class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  product: { type: Object, required: true },
  horizontal: { type: Boolean, default: false },
})

defineEmits(['addToCart'])

const { formatCount, formatPrice } = useFormat()
const productLink = computed(() => '/medications/' + (props.product.linkId ?? props.product.id))
const hasPrice = computed(() => Number.isFinite(props.product.price) && props.product.price > 0)
</script>
