<template>
  <UContainer>
    <div class="py-6 sm:py-9 lg:py-12">
      <div class="relative">
        <Transition name="sk">
          <div
            v-if="pending"
            key="sk"
            class="grid grid-cols-1 lg:grid-cols-2 gap-10"
          >
            <USkeleton class="aspect-square w-full rounded-xl" />
            <div class="space-y-4">
              <USkeleton class="h-5 w-24 rounded-full" />
              <USkeleton class="h-9 w-3/4 rounded-lg" />
              <USkeleton class="h-5 w-1/2 rounded-lg" />
              <USkeleton class="h-9 w-40 rounded-lg" />
              <USkeleton class="h-24 w-full rounded-lg" />
              <USkeleton class="h-9 w-full rounded-lg" />
            </div>
          </div>

          <div v-else key="content" class="space-y-5 lg:space-y-7">
            <nav aria-label="مسیر صفحه" class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-500 dark:text-gray-400">
              <UTooltip text="بازگشت به صفحه اصلی">
                <UButton
                  to="/"
                  color="primary"
                  variant="soft"
                  size="sm"
                  icon="i-heroicons-home"
                  aria-label="بازگشت به صفحه اصلی"
                >
                  صفحه اصلی
                </UButton>
              </UTooltip>
              <UIcon name="i-heroicons-chevron-left" class="size-3.5" aria-hidden="true" />
              <NuxtLink to="/medications" class="hover:text-brand-600 dark:hover:text-brand-300">محصولات</NuxtLink>
              <UIcon v-if="!notFound" name="i-heroicons-chevron-left" class="size-3.5" aria-hidden="true" />
              <span v-if="!notFound" aria-current="page" class="font-medium text-gray-700 dark:text-gray-200">{{ product.nameFa }}</span>
            </nav>

            <div v-if="notFound" class="text-center py-20">
              <UIcon
                name="i-heroicons-exclamation-triangle"
                class="w-20 h-20 text-gray-300 dark:text-gray-600 mx-auto mb-4"
              />
              <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">
                محصول یافت نشد
              </h3>
              <p class="text-gray-600 dark:text-gray-400 mb-6">
                محصولی با این شناسه وجود ندارد یا حذف شده است
              </p>
              <UButton
                to="/medications"
                color="primary"
                icon="i-heroicons-arrow-right"
              >
                بازگشت به لیست داروها
              </UButton>
            </div>

            <div v-else class="space-y-10 sm:space-y-14">
              <div>
                <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8 xl:gap-12">
                  <!-- Gallery -->
                  <div class="mx-auto flex w-[94%] max-w-[30rem] min-w-0 flex-col gap-3 lg:ms-0 lg:me-auto lg:w-[92%] lg:max-w-none lg:flex-row-reverse lg:items-start">
                    <div
                      class="flex w-full min-w-0 justify-center lg:flex-1"
                    >
                      <div class="relative w-fit max-w-full overflow-hidden rounded-3xl" :class="{ 'grid aspect-square w-full place-items-center bg-[#E4F0EC] dark:bg-gray-800': !activeImage }">
                        <div v-if="discountPercent > 0" class="absolute bottom-3 start-3 z-10">
                          <UBadge color="error" variant="solid" size="lg">
                            {{ formatCount(Math.round(discountPercent)) }}٪ تخفیف
                          </UBadge>
                        </div>

                        <UModal
                          v-if="activeImage"
                          :title="productHeading.title"
                          :description="product.brandTitle || undefined"
                          :ui="{
                            overlay: 'bg-[#102923]/90',
                            content: 'w-[calc(100%-1rem)] max-w-[49rem] overflow-auto rounded-2xl bg-default sm:w-[calc(100%-3rem)]',
                          }"
                        >
                          <button
                            type="button"
                            class="relative block max-w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-500"
                            aria-label="بزرگ‌نمایی عکس محصول"
                          >
                            <img :src="activeImage.url" :alt="product.nameFa" class="block h-auto max-h-[28rem] w-auto max-w-full object-contain" />
                            <span class="absolute bottom-3 end-3 grid size-9 place-items-center rounded-full bg-white/90 text-gray-700 shadow-sm dark:bg-gray-950/85 dark:text-gray-200">
                              <UIcon name="i-heroicons-magnifying-glass-plus" class="size-5" aria-hidden="true" />
                            </span>
                          </button>
                          <template #content="{ close }">
                            <div dir="rtl" class="space-y-4 p-3 sm:p-5" @keydown="handleGalleryKeydown">
                              <header class="flex items-center justify-between gap-4">
                                <div class="min-w-0">
                                  <p class="break-words text-base font-black text-highlighted sm:text-xl">
                                    {{ productHeading.title }}
                                  </p>
                                  <p v-if="product.brandTitle" class="mt-1 text-xs text-muted sm:text-sm">
                                    {{ product.brandTitle }}
                                  </p>
                                </div>
                                <UButton
                                  square
                                  type="button"
                                  color="neutral"
                                  variant="soft"
                                  icon="i-heroicons-x-mark"
                                  aria-label="بستن گالری تصاویر"
                                  class="size-10 shrink-0 justify-center rounded-full sm:size-11"
                                  @click="close()"
                                />
                              </header>

                              <div class="relative isolate h-[min(54dvh,27rem)] overflow-hidden rounded-xl bg-[#eef2f1] dark:bg-gray-800">
                                <img
                                  :src="activeImage.url"
                                  :alt="productHeading.title"
                                  class="size-full object-contain"
                                />

                                <template v-if="images.length > 1">
                                  <button
                                    type="button"
                                    aria-label="تصویر قبلی"
                                    class="absolute start-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white text-brand-700 shadow-md hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 sm:start-4 sm:size-12"
                                    @click="moveGalleryImage(-1)"
                                  >
                                    <UIcon name="i-heroicons-chevron-right" class="size-5" aria-hidden="true" />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label="تصویر بعدی"
                                    class="absolute end-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white text-brand-700 shadow-md hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 sm:end-4 sm:size-12"
                                    @click="moveGalleryImage(1)"
                                  >
                                    <UIcon name="i-heroicons-chevron-left" class="size-5" aria-hidden="true" />
                                  </button>
                                  <p role="status" class="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#18362f]/85 px-3 py-1 text-xs text-white">
                                    {{ formatCount(activeImageIndex + 1) }} از {{ formatCount(images.length) }}
                                  </p>
                                </template>
                              </div>

                              <div v-if="images.length > 1" class="overflow-x-auto overscroll-x-contain">
                                <div class="mx-auto flex w-max gap-2 p-1 sm:gap-3">
                                  <button
                                    v-for="(image, index) in images"
                                    :key="image.id ?? index"
                                    type="button"
                                    class="size-14 shrink-0 overflow-hidden rounded-lg border-2 bg-[#eef2f1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 sm:size-[4.5rem] dark:bg-gray-800"
                                    :class="index === activeImageIndex ? 'border-brand-600' : 'border-transparent opacity-75 hover:opacity-100'"
                                    :aria-label="`نمایش تصویر ${formatCount(index + 1)}`"
                                    :aria-pressed="index === activeImageIndex"
                                    @click="activeImageIndex = index"
                                  >
                                    <img :src="image.url" alt="" loading="lazy" class="size-full object-cover" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </template>
                        </UModal>
                        <UIcon
                          v-else
                          name="i-heroicons-cube"
                          class="w-32 h-32 text-gray-300 dark:text-gray-600"
                        />
                      </div>
                    </div>

                    <div v-if="images.length > 1" class="flex shrink-0 gap-2 overflow-x-auto p-0.5 lg:max-h-[32rem] lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto">
                      <button
                        v-for="(image, index) in images"
                        :key="image.id ?? index"
                        type="button"
                        class="size-16 shrink-0 overflow-hidden rounded-xl border-2 bg-[#E4F0EC] transition-colors focus-visible:outline-2 focus-visible:outline-brand-600 sm:size-[4.5rem] xl:size-20 dark:bg-gray-800"
                        :aria-label="`نمایش تصویر ${index + 1}`"
                        :aria-pressed="index === activeImageIndex"
                        :class="index === activeImageIndex ? 'border-brand-500' : 'border-transparent hover:border-brand-300 dark:hover:border-brand-500'"
                        @click="activeImageIndex = index"
                      >
                        <img :src="image.url" alt="" loading="lazy" class="h-full w-full object-cover" />
                      </button>
                    </div>
                  </div>

                  <div class="min-w-0 space-y-4 lg:pt-3">
                    <NuxtLink
                      to="/"
                      class="inline-flex items-center gap-2 rounded text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    >
                      <UIcon name="i-heroicons-arrow-right" class="size-4" aria-hidden="true" />
                      بازگشت به صفحه اصلی
                    </NuxtLink>

                    <UBadge
                      v-if="product.isPrescriptionRequired"
                      color="warning"
                      variant="solid"
                      size="md"
                    >
                      <UIcon
                        name="i-heroicons-document-text"
                        class="w-4 h-4 ms-1"
                      />
                      نسخه‌دار
                    </UBadge>

                    <div v-if="productHeading.labels.length" class="flex flex-wrap gap-2">
                      <UBadge v-for="label in productHeading.labels" :key="label" :color="label === 'زودمصرف' ? 'warning' : 'primary'" variant="subtle" class="rounded-full px-3">
                        {{ label }}
                      </UBadge>
                    </div>
                    <h1
                      class="text-3xl font-black leading-snug text-[#172334] sm:text-4xl xl:text-5xl dark:text-white"
                    >
                      {{ productHeading.title }}
                    </h1>
                    <div class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                      <NuxtLink
                        v-if="product.brandTitle && product.brandId"
                        :to="`/brands/${product.brandId}`"
                        class="font-bold text-gray-600 dark:text-gray-400 hover:text-brand-500 dark:hover:text-brand-400 transition-colors"
                      >
                        برند: {{ product.brandTitle }}
                      </NuxtLink>
                      <span v-else-if="product.brandTitle" class="font-bold text-gray-600 dark:text-gray-400">
                        برند: {{ product.brandTitle }}
                      </span>

                      <span v-if="product.nameEn" dir="ltr" class="text-gray-500 dark:text-gray-400">{{ product.nameEn }}</span>

                      <span v-if="product.reviewCount" class="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                        <UIcon name="i-heroicons-star-solid" class="w-4 h-4 text-yellow-400" />
                        <span class="font-bold text-gray-900 dark:text-white">
                          {{ Number(product.rating || 0).toLocaleString('fa-IR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) }}
                        </span>
                        ({{ formatCount(product.reviewCount) }} نظر)
                      </span>
                    </div>

                    <!-- Variants (colour, size, ...) -->
                    <div v-if="variants.length > 0" class="space-y-2">
                      <p class="text-sm font-bold text-gray-900 dark:text-white">انتخاب گزینه</p>
                      <div class="flex flex-wrap gap-2">
                        <UButton
                          v-for="variant in variants"
                          :key="variant.id"
                          size="md"
                          color="neutral"
                          :variant="variant.id === selectedVariantId ? 'solid' : 'outline'"
                          :disabled="variant.availableQuantity <= 0"
                          @click="selectedVariantId = variant.id"
                        >
                          {{ variantLabel(variant) }}
                        </UButton>
                      </div>
                    </div>

                    <p
                      v-if="product.description"
                      class="whitespace-pre-line text-sm leading-7 text-gray-700 sm:text-base dark:text-gray-300"
                    >
                      {{ product.description }}
                    </p>

                    <div class="space-y-5 border-t border-gray-200 pt-5 dark:border-gray-800">
                      <div class="space-y-2">
                        <div v-if="savings > 0 && !needsVariant" class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                          <del class="text-gray-500 dark:text-gray-400">{{ formatPrice(basePrice) }}</del>
                          <span class="font-medium text-error">{{ formatPrice(savings) }} صرفه‌جویی</span>
                        </div>
                        <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                          <p class="text-2xl font-black text-gray-900 sm:text-3xl dark:text-white">
                            {{ formatCount(finalPrice) }}
                            <span class="text-base font-medium">تومان</span>
                          </p>
                          <UBadge v-if="inStock === true" color="success" variant="subtle" size="md">موجود</UBadge>
                          <UBadge v-else-if="inStock === false" color="error" variant="subtle" size="md">ناموجود</UBadge>
                        </div>
                      </div>

                      <div class="flex flex-wrap items-stretch gap-2 sm:gap-3">
                        <div v-if="canAddToCart" role="group" aria-label="تعداد برای افزودن به سبد" class="flex items-center rounded-xl border border-gray-200 dark:border-gray-700">
                          <button type="button" aria-label="افزایش تعداد" :disabled="purchaseQuantity >= maximumQuantity" class="grid size-10 place-items-center rounded-xl text-brand-700 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600 disabled:opacity-40 dark:text-brand-300 dark:hover:bg-brand-950" @click="requestedQuantity = purchaseQuantity + 1">
                            <UIcon name="i-heroicons-plus" class="size-5" aria-hidden="true" />
                          </button>
                          <output aria-live="polite" class="min-w-7 text-center font-semibold tabular-nums text-gray-900 dark:text-white">{{ formatCount(purchaseQuantity) }}</output>
                          <button type="button" aria-label="کاهش تعداد" :disabled="purchaseQuantity <= minimumQuantity" class="grid size-10 place-items-center rounded-xl text-brand-700 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600 disabled:opacity-40 dark:text-brand-300 dark:hover:bg-brand-950" @click="requestedQuantity = purchaseQuantity - 1">
                            <UIcon name="i-heroicons-minus" class="size-5" aria-hidden="true" />
                          </button>
                        </div>
                        <UButton
                          block
                          color="primary"
                          size="xl"
                          icon="i-heroicons-shopping-cart"
                          class="min-w-max flex-1 justify-center rounded-xl"
                          :disabled="!canAddToCart"
                          @click="handleAddToCart"
                        >
                          {{ addToCartLabel }}
                        </UButton>
                        <UButton
                          v-if="wishlistEnabled"
                          square
                          color="primary"
                          variant="outline"
                          size="xl"
                          class="shrink-0"
                          :icon="wished ? 'i-heroicons-heart-solid' : 'i-heroicons-heart'"
                          :aria-label="wished ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'"
                          :aria-pressed="wished"
                          :title="wished ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'"
                          :loading="togglingWish"
                          @click="toggleWishlist"
                        />
                      </div>

                      <UButton
                        v-if="stockAlertsEnabled && inStock === false"
                        block
                        color="primary"
                        variant="soft"
                        :icon="alerted ? 'i-heroicons-bell-alert-solid' : 'i-heroicons-bell-alert'"
                        :loading="togglingAlert"
                        @click="toggleStockAlert"
                      >
                        {{ alerted ? 'لغو خبرم کن' : 'موجود شد خبرم کن' }}
                      </UButton>
                    </div>

                    <div v-if="hasAdditionalInfo">
                      <button
                        id="product-additional-info-toggle"
                        type="button"
                        class="group flex w-full flex-col items-center gap-1.5 rounded-xl text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        aria-controls="product-additional-info"
                        :aria-expanded="additionalInfoOpen"
                        @click="toggleAdditionalInfo"
                      >
                        <span class="w-full rounded-xl border border-primary/50 px-4 py-3 text-center group-hover:bg-primary/5">
                          مشخصات و اطلاعات مصرف
                        </span>
                        <UIcon
                          name="i-heroicons-chevron-down"
                          class="size-4 transition-transform motion-reduce:transition-none"
                          :class="{ 'rotate-180': additionalInfoOpen }"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Specs + pharmacy info -->
              <section
                v-if="hasAdditionalInfo"
                v-show="additionalInfoOpen"
                id="product-additional-info"
                ref="additionalInfoSection"
                aria-labelledby="product-additional-info-heading"
                class="min-w-0 scroll-mt-24 border-t border-gray-200 pt-6 sm:pt-8 dark:border-gray-800"
              >
                <div class="space-y-5">
                  <div class="flex flex-wrap items-center justify-between gap-4">
                    <div class="flex items-center gap-3">
                      <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-900/60 dark:text-brand-300">
                        <UIcon name="i-heroicons-clipboard-document-list" class="size-5" aria-hidden="true" />
                      </span>
                      <h2 id="product-additional-info-heading" class="text-xl font-black text-gray-900 sm:text-2xl dark:text-white">
                        اطلاعات تکمیلی <span class="text-brand-600 dark:text-brand-400">محصول</span>
                      </h2>
                    </div>

                    <dl v-if="healthCode" class="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg bg-white px-3 py-2 text-sm ring-1 ring-brand-200/60 dark:bg-gray-900 dark:ring-brand-900/80">
                      <dt class="font-medium text-gray-600 dark:text-gray-300">کد بهداشتی (IRC)</dt>
                      <dd dir="ltr" class="break-all font-mono font-semibold text-brand-700 dark:text-brand-300">{{ healthCode }}</dd>
                    </dl>
                  </div>

                  <div v-if="specs.length || infoSections.length || ingredientAmounts.length" class="space-y-5">
                    <div v-if="specs.length" class="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
                      <h3 class="font-bold text-gray-900 dark:text-white">مشخصات محصول</h3>
                      <dl class="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        <div v-for="spec in specs" :key="spec.name" class="min-w-0 rounded-lg bg-gray-50 px-3 py-2.5 text-sm dark:bg-gray-800/60">
                          <dt class="text-gray-500 dark:text-gray-400">{{ spec.name }}</dt>
                          <dd class="mt-1 break-words font-medium text-gray-900 dark:text-white">{{ spec.value }}</dd>
                        </div>
                      </dl>
                    </div>

                    <div v-if="infoSections.length" class="grid items-start gap-4" :class="{ 'sm:grid-cols-2': infoGroups.length > 1 }">
                      <div v-for="group in infoGroups" :key="group.key" class="space-y-2">
                        <details
                          v-for="section in group.sections"
                          :key="section.key"
                          class="group min-w-0 rounded-xl border"
                          :class="group.key === 'safety'
                            ? 'border-amber-200/80 bg-amber-50/80 dark:border-amber-900/60 dark:bg-amber-950/25'
                            : 'border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900'"
                        >
                          <summary class="flex cursor-pointer list-none items-center gap-2 rounded-xl px-4 py-3.5 font-bold focus-visible:outline-2 focus-visible:outline-brand-600 [&::-webkit-details-marker]:hidden" :class="group.key === 'safety' ? 'text-amber-900 dark:text-amber-200' : 'text-gray-900 dark:text-white'">
                            <UIcon :name="INFO_ICONS[section.key]" class="size-5 shrink-0" aria-hidden="true" />
                            {{ section.title }}
                            <UIcon name="i-heroicons-chevron-down" class="ms-auto size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                          </summary>
                          <p class="whitespace-pre-line break-words px-4 pb-4 text-sm leading-7 text-gray-700 dark:text-gray-300">{{ section.text }}</p>
                        </details>
                      </div>
                    </div>

                    <div v-if="ingredientAmounts.length" class="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
                      <h3 id="product-ingredients-heading" class="flex items-center gap-2 border-b border-gray-200 px-4 py-3.5 font-bold text-gray-900 dark:border-gray-800 dark:text-white">
                        <UIcon name="i-heroicons-table-cells" class="size-5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                        جدول ترکیبات
                      </h3>
                      <div class="overflow-x-auto">
                        <table aria-labelledby="product-ingredients-heading" class="w-full min-w-[28rem] text-sm">
                          <thead class="bg-brand-50 text-brand-800 dark:bg-brand-950/30 dark:text-brand-200">
                            <tr>
                              <th scope="col" class="px-4 py-3 text-start">نام ماده</th>
                              <th scope="col" class="px-4 py-3 text-start">مقدار در هر وعده</th>
                              <th scope="col" class="px-4 py-3 text-start">واحد</th>
                              <th scope="col" class="px-4 py-3 text-start">درصد نیاز روزانه</th>
                            </tr>
                          </thead>
                          <tbody class="divide-y divide-gray-100 text-gray-700 dark:divide-gray-800 dark:text-gray-300">
                            <tr v-for="(row, index) in ingredientAmounts" :key="index" class="even:bg-gray-50/75 dark:even:bg-gray-800/40">
                              <th scope="row" class="px-4 py-3 text-start font-semibold text-gray-900 dark:text-white">{{ row.name }}</th>
                              <td class="whitespace-nowrap px-4 py-3 font-medium tabular-nums">{{ formatIngredientNumber(row.amountPerServing) }}</td>
                              <td class="px-4 py-3">{{ row.unit }}</td>
                              <td class="px-4 py-3">
                                <span v-if="row.dailyValuePercent != null" class="inline-flex rounded-full bg-brand-50 px-2.5 py-0.5 font-semibold tabular-nums text-brand-700 dark:bg-brand-950/50 dark:text-brand-300">
                                  {{ formatIngredientNumber(row.dailyValuePercent) }}٪
                                </span>
                                <span v-else class="text-gray-500 dark:text-gray-400">—</span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  <div class="flex justify-center border-t border-gray-100 px-4 py-3 dark:border-gray-800">
                    <UButton
                      color="primary"
                      variant="soft"
                      size="lg"
                      icon="i-heroicons-chevron-up"
                      @click="closeAdditionalInfo"
                    >
                      بستن این بخش
                    </UButton>
                  </div>
                </div>
              </section>

              <RelatedGoods :goods-id="product.id" />
              <ProductReviews :goods-id="product.id" />
              <ProductQuestions v-if="goodsQuestionsEnabled" :goods-id="product.id" />
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </UContainer>
</template>

<script setup>
import { MEDICAL_INFO_FIELDS } from '@/utils/medicalInfo'
import { ref, computed } from 'vue'
import { useCartStore } from '~/stores/cart'

const route = useRoute()
const app = useNuxtApp()
const cartStore = useCartStore()
const toast = useAppToast()
const guestWishlist = useGuestWishlist()
const { formatPrice, formatCount } = useFormat()
const { profile: storeProfile, wishlistEnabled, stockAlertsEnabled, goodsQuestionsEnabled, variantsEnabled } =
  useStoreProfile()

const product = ref({})
const productHeading = computed(() => {
  const name = product.value.nameFa || ''
  const suffix = name.match(/\s+[-–—]\s+(زودمصرف و ویژه|زودمصرف|ویژه)$/u)
  return suffix
    ? { title: name.slice(0, suffix.index), labels: suffix[1].split(' و ') }
    : { title: name, labels: [] }
})
const pending = ref(true)
const notFound = ref(false)

// ---------- gallery ----------
const images = computed(() => {
  const attachments = (product.value?.attachments ?? []).filter(
    (attachment) => attachment.url && (!attachment.fileType || attachment.fileType.startsWith('image'))
  )
  // primary first
  return [...attachments].sort((a, b) => Number(Boolean(b.isPrimary)) - Number(Boolean(a.isPrimary)))
})
const activeImageIndex = ref(0)
const activeImage = computed(() => images.value[activeImageIndex.value] ?? null)

function moveGalleryImage(step) {
  const count = images.value.length
  if (count < 2) return
  activeImageIndex.value = (activeImageIndex.value + step + count) % count
}

function handleGalleryKeydown(event) {
  if (images.value.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
  event.preventDefault()
  moveGalleryImage(event.key === 'ArrowLeft' ? 1 : -1)
}

// ---------- variants ----------
// A product with variants (isModel) isn't sold itself: the shopper picks a variant, which has its own price and stock.
// Hidden only when the store profile has loaded and says variants are off (a failed profile call must not block buying)
const variants = computed(() =>
  storeProfile.value && !variantsEnabled.value
    ? []
    : (product.value?.variants ?? []).filter((variant) => variant.isActive !== false)
)
const selectedVariantId = ref(null)
const selectedVariant = computed(() => variants.value.find((variant) => variant.id === selectedVariantId.value) ?? null)
const needsVariant = computed(() => variants.value.length > 0 && !selectedVariant.value)

// what the price/stock block describes: the picked variant, else the product itself
const unit = computed(() => selectedVariant.value ?? product.value)

const basePrice = computed(() => Number(unit.value?.price ?? 0))
const discountPercent = computed(() => Number(unit.value?.activeDiscountPercent ?? 0))
const finalPrice = computed(() => {
  if (!selectedVariant.value && variants.value.length > 0) {
    // nothing picked yet: lead with the cheapest variant
    return Math.min(...variants.value.map((variant) => Number(variant.finalPrice ?? variant.price ?? 0)))
  }
  return Number(unit.value?.finalPrice ?? unit.value?.price ?? 0)
})

// what the discount saves on one unit (only meaningful once a variant is picked or for a simple product)
const savings = computed(() =>
  discountPercent.value > 0 ? Math.max(0, Math.round(basePrice.value - finalPrice.value)) : 0
)

const inStock = computed(() => {
  if (variants.value.length > 0) {
    return selectedVariant.value
      ? selectedVariant.value.availableQuantity > 0
      : variants.value.some((variant) => variant.availableQuantity > 0)
  }
  return product.value?.inStock ?? null
})

const requestedQuantity = ref(1)
const quantityInCart = computed(() => {
  const id = selectedVariant.value?.id ?? product.value.id
  return cartStore.items.find((item) => item.id === id)?.quantity ?? 0
})
const minimumQuantity = computed(() => quantityInCart.value ? 1 : Math.max(1, Number(product.value.minOrderQuantity) || 1))
const maximumQuantity = computed(() => {
  const available = unit.value?.availableQuantity
  return available == null ? Infinity : Math.max(0, available - quantityInCart.value)
})
const purchaseQuantity = computed(() => Math.min(maximumQuantity.value, Math.max(minimumQuantity.value, requestedQuantity.value)))
const canAddToCart = computed(() => !needsVariant.value && inStock.value !== false && maximumQuantity.value >= minimumQuantity.value)

watch(selectedVariantId, () => { requestedQuantity.value = 1 })

const addToCartLabel = computed(() => {
  if (inStock.value === false) return 'ناموجود'
  if (!needsVariant.value && !canAddToCart.value) return 'موجودی کافی نیست'
  return needsVariant.value ? 'ابتدا گزینه را انتخاب کنید' : 'افزودن به سبد خرید'
})

// ---------- specs / pharmacy info ----------
const specs = computed(() =>
  (product.value?.attributes ?? [])
    .map((attribute) => ({ name: attribute.attributeName, value: attributeValueText(attribute) }))
    .filter((spec) => spec.name && spec.value)
)

const INFO_SECTIONS = [
  { key: 'usageInstructions', title: 'روش مصرف' },
  { key: 'warnings', title: 'هشدارها و تداخل‌ها' },
  { key: 'sideEffects', title: 'عوارض جانبی' },
  { key: 'storageConditions', title: 'شرایط نگهداری' },
  { key: 'ingredients', title: 'ترکیبات' },
]
const INFO_ICONS = {
  usageInstructions: 'i-heroicons-clock',
  warnings: 'i-heroicons-exclamation-triangle',
  sideEffects: 'i-heroicons-heart',
  storageConditions: 'i-heroicons-archive-box',
  ingredients: 'i-heroicons-list-bullet',
  indications: 'i-heroicons-clipboard-document-check',
  drugInteractions: 'i-heroicons-arrows-right-left',
  contraindications: 'i-heroicons-no-symbol',
  pregnancyAndBreastfeeding: 'i-heroicons-user',
}

const infoSections = computed(() =>
  (product.value?.medicalInfoEnabled ? [...INFO_SECTIONS, ...MEDICAL_INFO_FIELDS] : INFO_SECTIONS)
    .map((section) => ({ ...section, text: htmlToText(product.value?.info?.[section.key]) }))
    .filter((section) => section.text)
)

const safetyFields = new Set(['contraindications', 'warnings', 'drugInteractions', 'pregnancyAndBreastfeeding'])
const infoGroups = computed(() => [
  { key: 'safety', sections: infoSections.value.filter(({ key }) => safetyFields.has(key)) },
  { key: 'general', sections: infoSections.value.filter(({ key }) => !safetyFields.has(key)) },
].filter(({ sections }) => sections.length))

const ingredientAmounts = computed(() =>
  product.value?.medicalInfoEnabled ? (product.value.info?.ingredientAmounts ?? []) : []
)
const healthCode = computed(() =>
  product.value?.medicalInfoEnabled ? product.value.info?.healthCode : null
)
const ingredientNumberFormatter = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 6 })
const formatIngredientNumber = (value) => ingredientNumberFormatter.format(value)
const hasAdditionalInfo = computed(() =>
  specs.value.length > 0 || infoSections.value.length > 0 || ingredientAmounts.value.length > 0 || Boolean(healthCode.value)
)

const additionalInfoOpen = ref(false)
const additionalInfoSection = ref(null)

async function toggleAdditionalInfo() {
  additionalInfoOpen.value = !additionalInfoOpen.value
  if (additionalInfoOpen.value) {
    await nextTick()
    additionalInfoSection.value?.scrollIntoView({ block: 'start' })
  }
}

async function closeAdditionalInfo() {
  additionalInfoOpen.value = false
  await nextTick()
  document.getElementById('product-additional-info-toggle')?.focus()
}

// ---------- load ----------
const fetchProduct = async () => {
  additionalInfoOpen.value = false
  requestedQuantity.value = 1
  pending.value = true
  notFound.value = false

  try {
    const response = await app.$api.goods.getGoods({ data: { id: Number(route.params.id) } })
    const data = response?.data?.data

    if (!data) {
      notFound.value = true
    } else {
      product.value = data
      activeImageIndex.value = 0
      // land on the first variant that can be bought; none in stock → leave unselected
      selectedVariantId.value =
        (data.variants ?? []).find((variant) => variant.isActive !== false && variant.availableQuantity > 0)?.id ?? null
      pageTitle.value = `${data.nameFa} | داروخانه آنلاین`
    }
  } catch (error) {
    console.error('Error fetching product:', error)
    notFound.value = true
  } finally {
    pending.value = false
  }
}

const handleAddToCart = () => {
  if (!canAddToCart.value) return

  const variant = selectedVariant.value
  const cartProduct = {
    id: variant?.id ?? product.value.id,
    nameFa: variant ? `${product.value.nameFa} - ${variantLabel(variant)}` : product.value.nameFa,
    nameEn: product.value.nameEn,
    price: finalPrice.value,
    image: images.value[0]?.url ?? null,
    minOrderQuantity: product.value.minOrderQuantity || 1,
  }

  const quantityAdded = cartStore.addItem(cartProduct, purchaseQuantity.value)
  requestedQuantity.value = 1

  if (quantityAdded > 1) {
    toast.success(
      'به سبد خرید اضافه شد',
      `${cartProduct.nameFa} - ${quantityAdded} عدد`
    )
  } else {
    toast.success('به سبد خرید اضافه شد', cartProduct.nameFa || 'محصول')
  }
}

// ---------- wishlist / stock alerts ----------
const accountWishedId = ref(null)
let wishlistLoadVersion = 0
const wishlistGoodsId = computed(() => product.value.parentId ?? product.value.id)
const wished = computed(() => guestWishlist.loggedIn.value
  ? accountWishedId.value === wishlistGoodsId.value && wishlistGoodsId.value != null
  : guestWishlist.items.value.some((item) => item.goodsId === wishlistGoodsId.value)
)
const alerted = ref(false)
const togglingWish = ref(false)
const togglingAlert = ref(false)

const requireLogin = () => {
  if (app.$auth.loggedIn) return true
  navigateTo({ path: '/login', query: { redirect: route.fullPath } })
  return false
}

const loadUserFlags = async () => {
  if (!app.$auth.loggedIn) return
  const id = Number(route.params.id)
  const targetId = wishlistGoodsId.value
  if (wishlistEnabled.value && targetId) {
    const version = ++wishlistLoadVersion
    try {
      await guestWishlist.merge()
      const ids = (await app.$api.storefront.listWishlistIds()).data.data ?? []
      if (version === wishlistLoadVersion && guestWishlist.loggedIn.value && targetId === wishlistGoodsId.value) {
        accountWishedId.value = ids.includes(targetId) ? targetId : null
      }
    } catch {
      // The product can still be viewed when the wishlist request fails.
    }
  }
  if (stockAlertsEnabled.value) {
    try {
      const ids = (await app.$api.storefront.listStockAlertIds()).data.data ?? []
      if (id === Number(route.params.id)) alerted.value = ids.includes(id)
    } catch {
      // Stock alert state is optional on the product page.
    }
  }
}

const toggleWishlist = async () => {
  const goodsId = wishlistGoodsId.value
  if (!goodsId || togglingWish.value) return
  const wasWished = wished.value
  if (!guestWishlist.loggedIn.value) {
    if (wasWished) guestWishlist.remove(goodsId)
    else guestWishlist.add({
      goodsId,
      goodsName: product.value.nameFa,
      card: { imageUrl: images.value[0]?.url ?? null },
    })
    toast.success(wasWished ? 'از علاقه‌مندی‌ها حذف شد' : 'به علاقه‌مندی‌ها اضافه شد')
    return
  }

  togglingWish.value = true
  wishlistLoadVersion++
  try {
    await guestWishlist.merge()
    if (wasWished) {
      await app.$api.storefront.removeFromWishlist(goodsId)
      guestWishlist.remove(goodsId)
    } else await app.$api.storefront.addToWishlist(goodsId)
    guestWishlist.notifyAccountChange()
    if (goodsId === wishlistGoodsId.value) accountWishedId.value = wasWished ? null : goodsId
    toast.success(wasWished ? 'از علاقه‌مندی‌ها حذف شد' : 'به علاقه‌مندی‌ها اضافه شد')
  } catch (error) {
    toast.error('ذخیره علاقه‌مندی ناموفق بود', error?.response?.data?.message)
  } finally {
    togglingWish.value = false
  }
}

const toggleStockAlert = async () => {
  if (!requireLogin()) return
  togglingAlert.value = true
  try {
    if (alerted.value) await app.$api.storefront.removeStockAlert(product.value.id)
    else await app.$api.storefront.addStockAlert(product.value.id)
    alerted.value = !alerted.value
  } catch (error) {
    toast.error('ثبت درخواست ناموفق بود', error?.response?.data?.message)
  } finally {
    togglingAlert.value = false
  }
}

// flags arrive async (store profile), so reload the user's state once they are known
watch([wishlistEnabled, stockAlertsEnabled, wishlistGoodsId, guestWishlist.loggedIn], () => {
  if (!guestWishlist.loggedIn.value) accountWishedId.value = null
  void loadUserFlags()
})

// opening another product from the related rows reuses this component
watch(
  () => route.params.id,
  () => {
    accountWishedId.value = null
    alerted.value = false
    fetchProduct()
    if (import.meta.client) window.scrollTo({ top: 0 })
  }
)

const pageTitle = ref('جزئیات محصول | داروخانه آنلاین')
useHead({ title: pageTitle })

onMounted(() => {
  guestWishlist.load()
  fetchProduct()
})
</script>
