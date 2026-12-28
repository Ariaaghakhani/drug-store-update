<template>
  <UContainer>
    <div class="pb-28 pt-5 sm:pt-7 lg:pb-12">
      <div class="relative">
        <Transition name="sk">
          <div
            v-if="pending"
            key="sk"
            class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
          >
            <USkeleton class="aspect-square w-full rounded-2xl lg:col-span-5" />
            <div class="space-y-4 lg:col-span-4">
              <USkeleton class="h-4 w-24 rounded-full" />
              <USkeleton class="h-8 w-3/4 rounded-lg" />
              <USkeleton class="h-5 w-1/2 rounded-lg" />
              <USkeleton class="h-32 w-full rounded-2xl" />
              <USkeleton class="h-14 w-full rounded-xl" />
            </div>
            <USkeleton class="h-80 w-full rounded-2xl md:col-span-2 lg:col-span-3" />
          </div>

          <div v-else key="content" class="space-y-6 lg:space-y-8">
            <nav aria-label="مسیر صفحه" class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-500 dark:text-gray-400">
              <NuxtLink to="/" class="hover:text-brand-600 dark:hover:text-brand-300">صفحه اصلی</NuxtLink>
              <span aria-hidden="true">/</span>
              <NuxtLink to="/medications" class="hover:text-brand-600 dark:hover:text-brand-300">محصولات</NuxtLink>
              <template v-if="!notFound">
                <span aria-hidden="true">/</span>
                <span aria-current="page" class="line-clamp-1 font-medium text-gray-700 dark:text-gray-200">{{ productHeading.title }}</span>
              </template>
            </nav>

            <div v-if="notFound" class="py-20 text-center">
              <UIcon
                name="i-heroicons-exclamation-triangle"
                class="mx-auto mb-4 size-20 text-gray-300 dark:text-gray-600"
              />
              <h3 class="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                محصول یافت نشد
              </h3>
              <p class="mb-6 text-gray-600 dark:text-gray-400">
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

            <div v-else class="space-y-10 sm:space-y-12">
              <section class="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-12 xl:gap-8">
                <div class="min-w-0 space-y-3 lg:col-span-5">
                  <div class="relative grid aspect-square place-items-center overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                    <div v-if="discountPercent > 0" class="absolute bottom-4 start-4 z-10">
                      <UBadge color="error" variant="solid" size="lg" class="rounded-full">
                        {{ formatCount(Math.round(discountPercent)) }}٪ تخفیف
                      </UBadge>
                    </div>
                    <div v-if="product.isPrescriptionRequired" class="absolute end-4 top-4 z-10">
                      <UBadge color="warning" variant="solid" size="lg" icon="i-heroicons-document-text" class="rounded-full">
                        نسخه‌دار
                      </UBadge>
                    </div>

                    <UModal
                      v-if="activeImage"
                      :title="productHeading.title"
                      :description="product.brandTitle || undefined"
                      :ui="{
                        overlay: 'bg-gray-900/90',
                        content: 'w-[calc(100%-1rem)] max-w-[49rem] overflow-auto rounded-2xl bg-default sm:w-[calc(100%-3rem)]',
                      }"
                    >
                      <button
                        type="button"
                        class="relative grid size-full cursor-zoom-in place-items-center p-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-500"
                        aria-label="بزرگ‌نمایی عکس محصول"
                      >
                        <img :src="activeImage.url" :alt="product.nameFa" class="max-h-full max-w-full object-contain" />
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

                          <div class="relative isolate h-[min(54dvh,27rem)] overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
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
                              <p role="status" class="absolute inset-x-0 bottom-3 mx-auto w-fit rounded-full bg-gray-900/85 px-3 py-1 text-xs text-white">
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
                                class="size-14 shrink-0 overflow-hidden rounded-lg border-2 bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 sm:size-18 dark:bg-gray-800"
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
                      class="size-32 text-gray-300 dark:text-gray-600"
                    />
                  </div>

                  <div v-if="images.length > 1" class="flex gap-2 overflow-x-auto p-0.5">
                    <button
                      v-for="(image, index) in images"
                      :key="image.id ?? index"
                      type="button"
                      class="size-16 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition-colors focus-visible:outline-2 focus-visible:outline-brand-600 dark:bg-gray-900"
                      :aria-label="`نمایش تصویر ${formatCount(index + 1)}`"
                      :aria-pressed="index === activeImageIndex"
                      :class="index === activeImageIndex ? 'border-brand-500' : 'border-gray-200 hover:border-brand-300 dark:border-gray-800 dark:hover:border-brand-500'"
                      @click="activeImageIndex = index"
                    >
                      <img :src="image.url" alt="" loading="lazy" class="size-full object-cover" />
                    </button>
                  </div>
                </div>

                <div class="min-w-0 space-y-5 lg:col-span-4 lg:pt-1">
                  <div class="space-y-3">
                    <div class="flex flex-wrap items-center gap-2 text-sm">
                      <NuxtLink
                        v-if="product.brandTitle && product.brandId"
                        :to="`/brands/${product.brandId}`"
                        class="font-bold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
                      >
                        {{ product.brandTitle }}
                      </NuxtLink>
                      <span v-else-if="product.brandTitle" class="font-bold text-gray-700 dark:text-gray-300">
                        {{ product.brandTitle }}
                      </span>
                      <UBadge
                        v-for="label in productHeading.labels"
                        :key="label"
                        :color="label === 'زودمصرف' ? 'warning' : 'primary'"
                        variant="subtle"
                        class="rounded-full px-3"
                      >
                        {{ label }}
                      </UBadge>
                    </div>
                    <h1 class="text-2xl font-black leading-relaxed text-gray-900 sm:text-3xl dark:text-white">
                      {{ productHeading.title }}
                    </h1>
                    <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600 dark:text-gray-400">
                      <a v-if="product.reviewCount" href="#product-reviews" class="flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-300">
                        <UIcon name="i-heroicons-star-solid" class="size-4 text-yellow-400" aria-hidden="true" />
                        <span class="font-bold text-gray-900 dark:text-white">
                          {{ Number(product.rating || 0).toLocaleString('fa-IR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) }}
                        </span>
                        ({{ formatCount(product.reviewCount) }} نظر)
                      </a>
                      <span v-if="product.nameEn" dir="ltr">{{ product.nameEn }}</span>
                    </div>
                  </div>

                  <div v-if="keySpecs.length" class="space-y-3 rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                    <p class="text-sm font-bold text-gray-900 dark:text-white">ویژگی‌های اصلی</p>
                    <dl class="space-y-2 text-sm">
                      <div v-for="spec in keySpecs" :key="spec.name" class="flex gap-2">
                        <dt class="shrink-0 text-gray-500 dark:text-gray-400">{{ spec.name }}:</dt>
                        <dd class="min-w-0 break-words font-medium text-gray-900 dark:text-white">{{ spec.value }}</dd>
                      </div>
                    </dl>
                    <a v-if="hasOverview" href="#product-overview" class="inline-flex items-center gap-1 text-sm font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300">
                      همه مشخصات
                      <UIcon name="i-heroicons-chevron-left" class="size-4 ltr:-scale-x-100" aria-hidden="true" />
                    </a>
                  </div>
                  <p
                    v-else-if="product.description"
                    class="line-clamp-4 whitespace-pre-line text-sm leading-7 text-gray-700 dark:text-gray-300"
                  >
                    {{ product.description }}
                  </p>

                  <div v-if="variants.length > 0" class="space-y-2">
                    <p class="text-sm font-bold text-gray-900 dark:text-white">انتخاب گزینه</p>
                    <div class="flex flex-wrap gap-2">
                      <button
                        v-for="variant in variants"
                        :key="variant.id"
                        type="button"
                        class="min-h-12 rounded-xl border px-3.5 py-2 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:cursor-not-allowed"
                        :class="variant.id === selectedVariantId
                          ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500 dark:bg-brand-900/40'
                          : variant.availableQuantity <= 0
                            ? 'border-dashed border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-900'
                            : 'border-gray-300 bg-white hover:border-brand-300 dark:border-gray-700 dark:bg-gray-900'"
                        :aria-pressed="variant.id === selectedVariantId"
                        :disabled="variant.availableQuantity <= 0"
                        @click="selectedVariantId = variant.id"
                      >
                        <span
                          class="block text-sm font-bold"
                          :class="variant.id === selectedVariantId ? 'text-brand-700 dark:text-brand-200' : variant.availableQuantity <= 0 ? 'text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-white'"
                        >
                          {{ variantLabel(variant) }}
                        </span>
                        <span class="text-xs text-gray-500 dark:text-gray-400">
                          {{ variant.availableQuantity <= 0 ? 'ناموجود' : formatPrice(variant.finalPrice ?? variant.price ?? 0) }}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                <aside aria-label="خرید محصول" class="min-w-0 space-y-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:col-span-2 lg:sticky lg:top-24 lg:col-span-3 dark:border-gray-800 dark:bg-gray-900">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <UBadge v-if="inStock === true" color="success" variant="subtle" size="md" class="rounded-full">موجود</UBadge>
                    <UBadge v-else-if="inStock === false" color="error" variant="subtle" size="md" class="rounded-full">ناموجود</UBadge>
                    <span v-if="lowStockCount" class="text-xs font-medium text-orange-700 dark:text-orange-300">فقط {{ formatCount(lowStockCount) }} عدد باقی مانده</span>
                  </div>

                  <div class="space-y-1">
                    <div v-if="savings > 0 && !needsVariant" class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                      <del class="text-gray-500 dark:text-gray-400">{{ formatCount(basePrice) }}</del>
                      <span class="font-bold text-error">{{ formatPrice(savings) }} صرفه‌جویی</span>
                    </div>
                    <p class="text-3xl font-black text-gray-900 dark:text-white">
                      <span v-if="needsVariant" class="text-base font-medium">از </span>
                      {{ formatCount(finalPrice) }}
                      <span class="text-base font-medium">تومان</span>
                    </p>
                  </div>

                  <div class="flex items-stretch gap-2">
                    <div v-if="canAddToCart" role="group" aria-label="تعداد برای افزودن به سبد" class="flex items-center rounded-xl border border-gray-300 dark:border-gray-700">
                      <button type="button" aria-label="افزایش تعداد" :disabled="purchaseQuantity >= maximumQuantity" class="grid size-11 place-items-center rounded-xl text-brand-700 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600 disabled:opacity-40 dark:text-brand-300 dark:hover:bg-brand-900/40" @click="requestedQuantity = purchaseQuantity + 1">
                        <UIcon name="i-heroicons-plus" class="size-5" aria-hidden="true" />
                      </button>
                      <output aria-live="polite" class="min-w-6 text-center font-semibold tabular-nums text-gray-900 dark:text-white">{{ formatCount(purchaseQuantity) }}</output>
                      <button type="button" aria-label="کاهش تعداد" :disabled="purchaseQuantity <= minimumQuantity" class="grid size-11 place-items-center rounded-xl text-brand-700 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600 disabled:opacity-40 dark:text-brand-300 dark:hover:bg-brand-900/40" @click="requestedQuantity = purchaseQuantity - 1">
                        <UIcon name="i-heroicons-minus" class="size-5" aria-hidden="true" />
                      </button>
                    </div>
                    <UButton
                      block
                      color="primary"
                      size="xl"
                      icon="i-heroicons-shopping-cart"
                      class="flex-1 justify-center rounded-xl"
                      :disabled="!canAddToCart"
                      @click="handleAddToCart"
                    >
                      {{ addToCartLabel }}
                    </UButton>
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

                  <button
                    v-if="wishlistEnabled"
                    type="button"
                    class="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold text-brand-700 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600 disabled:opacity-60 dark:text-brand-300 dark:hover:bg-brand-900/40"
                    :aria-pressed="wished"
                    :disabled="togglingWish"
                    @click="toggleWishlist"
                  >
                    <UIcon :name="wished ? 'i-heroicons-heart-solid' : 'i-heroicons-heart'" class="size-5" aria-hidden="true" />
                    {{ wished ? 'در علاقه‌مندی‌های شما' : 'افزودن به علاقه‌مندی‌ها' }}
                  </button>

                  <ul class="space-y-3 border-t border-gray-200 pt-4 text-sm text-gray-700 dark:border-gray-800 dark:text-gray-300">
                    <li class="flex items-center gap-2">
                      <UIcon name="i-heroicons-truck" class="size-5 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                      ارسال از داروخانه تا درِ خانه
                    </li>
                    <li v-if="healthCode" class="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <UIcon name="i-heroicons-shield-check" class="size-5 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                      کد اصالت IRC
                      <span dir="ltr" class="break-all font-mono font-semibold text-gray-900 dark:text-white">{{ healthCode }}</span>
                    </li>
                    <li class="flex items-center gap-2">
                      <UIcon name="i-heroicons-chat-bubble-left-right" class="size-5 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                      <NuxtLink to="/contact" class="font-medium text-brand-700 hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200">مشاوره با داروساز</NuxtLink>
                    </li>
                  </ul>
                </aside>
              </section>

              <nav
                v-if="sectionLinks.length > 1"
                aria-label="بخش‌های صفحه محصول"
                class="sticky top-16 z-10 -mx-1 flex gap-1 overflow-x-auto rounded-2xl border border-gray-200 bg-white/95 p-1.5 backdrop-blur-sm lg:top-20 dark:border-gray-800 dark:bg-gray-900/95"
              >
                <a
                  v-for="link in sectionLinks"
                  :key="link.id"
                  :href="`#${link.id}`"
                  class="shrink-0 rounded-xl px-4 py-2.5 text-sm font-bold whitespace-nowrap text-gray-600 hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-500 dark:text-gray-300 dark:hover:bg-brand-900/40 dark:hover:text-brand-200"
                >
                  {{ link.label }}
                </a>
              </nav>

              <div v-if="hasOverview || infoGroups.length || ingredientAmounts.length" class="grid items-start gap-6 lg:grid-cols-12">
                <div class="min-w-0 space-y-5 lg:col-span-8">
                  <section
                    v-if="hasOverview"
                    id="product-overview"
                    aria-labelledby="product-overview-heading"
                    class="scroll-mt-40 space-y-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
                  >
                    <h2 id="product-overview-heading" class="text-lg font-black text-gray-900 dark:text-white">معرفی و مشخصات</h2>
                    <p
                      v-if="product.description"
                      class="whitespace-pre-line text-sm leading-8 text-gray-700 sm:text-base dark:text-gray-300"
                    >
                      {{ product.description }}
                    </p>
                    <dl v-if="specs.length" class="grid gap-2 sm:grid-cols-2">
                      <div v-for="spec in specs" :key="spec.name" class="min-w-0 rounded-xl bg-gray-50 px-3 py-2.5 text-sm dark:bg-gray-800/60">
                        <dt class="text-gray-500 dark:text-gray-400">{{ spec.name }}</dt>
                        <dd class="mt-1 break-words font-medium text-gray-900 dark:text-white">{{ spec.value }}</dd>
                      </div>
                    </dl>
                  </section>

                  <section
                    v-for="group in infoGroups"
                    :id="group.key === 'safety' ? 'product-safety' : 'product-usage'"
                    :key="group.key"
                    :aria-label="group.key === 'safety' ? 'هشدارها و تداخل‌ها' : 'اطلاعات مصرف'"
                    class="scroll-mt-40 space-y-4 rounded-2xl border p-5"
                    :class="group.key === 'safety'
                      ? 'border-warning/40 bg-warning-bg dark:border-warning/40 dark:bg-warning/10'
                      : 'border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900'"
                  >
                    <div v-for="section in group.sections" :key="section.key" class="space-y-1.5">
                      <h2
                        class="flex items-center gap-2 text-base font-black"
                        :class="group.key === 'safety' ? 'text-orange-800 dark:text-orange-300' : 'text-gray-900 dark:text-white'"
                      >
                        <UIcon :name="INFO_ICONS[section.key]" class="size-5 shrink-0" aria-hidden="true" />
                        {{ section.title }}
                      </h2>
                      <p
                        class="whitespace-pre-line break-words text-sm leading-8"
                        :class="group.key === 'safety' ? 'text-orange-950 dark:text-orange-100' : 'text-gray-700 dark:text-gray-300'"
                      >
                        {{ section.text }}
                      </p>
                    </div>
                  </section>

                  <section
                    v-if="ingredientAmounts.length"
                    id="product-ingredients"
                    class="scroll-mt-40 overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900"
                  >
                    <h2 id="product-ingredients-heading" class="flex items-center gap-2 border-b border-gray-200 px-5 py-4 text-lg font-black text-gray-900 dark:border-gray-800 dark:text-white">
                      <UIcon name="i-heroicons-table-cells" class="size-5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                      جدول ترکیبات
                    </h2>
                    <div class="overflow-x-auto">
                      <table aria-labelledby="product-ingredients-heading" class="w-full min-w-md text-sm">
                        <thead class="bg-brand-50 text-brand-800 dark:bg-brand-900/30 dark:text-brand-200">
                          <tr>
                            <th scope="col" class="px-5 py-3 text-start">نام ماده</th>
                            <th scope="col" class="px-5 py-3 text-start">مقدار در هر وعده</th>
                            <th scope="col" class="px-5 py-3 text-start">واحد</th>
                            <th scope="col" class="px-5 py-3 text-start">درصد نیاز روزانه</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100 text-gray-700 dark:divide-gray-800 dark:text-gray-300">
                          <tr v-for="(row, index) in ingredientAmounts" :key="index" class="even:bg-gray-50/75 dark:even:bg-gray-800/40">
                            <th scope="row" class="px-5 py-3 text-start font-semibold text-gray-900 dark:text-white">{{ row.name }}</th>
                            <td class="px-5 py-3 font-medium tabular-nums whitespace-nowrap">{{ formatIngredientNumber(row.amountPerServing) }}</td>
                            <td class="px-5 py-3">{{ row.unit }}</td>
                            <td class="px-5 py-3">
                              <span v-if="row.dailyValuePercent != null" class="inline-flex rounded-full bg-brand-50 px-2.5 py-0.5 font-semibold tabular-nums text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
                                {{ formatIngredientNumber(row.dailyValuePercent) }}٪
                              </span>
                              <span v-else class="text-gray-500 dark:text-gray-400">—</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>

                <aside class="space-y-3 rounded-2xl bg-brand-900 p-5 text-white lg:sticky lg:top-40 lg:col-span-4 dark:bg-brand-900/60">
                  <p class="text-base font-black">سؤالی درباره این محصول دارید؟</p>
                  <p class="text-sm leading-7 text-brand-100">پیش از مصرف، درباره مقدار مصرف یا تداخل با داروهای دیگر از داروساز بپرسید.</p>
                  <UButton to="/contact" color="neutral" variant="solid" class="bg-white text-brand-900 hover:bg-brand-50" icon="i-heroicons-chat-bubble-left-right">
                    پیام به داروساز
                  </UButton>
                </aside>
              </div>

              <RelatedGoods :goods-id="product.id" />
              <div id="product-reviews" class="scroll-mt-40">
                <ProductReviews :goods-id="product.id" />
              </div>
              <div v-if="goodsQuestionsEnabled" id="product-questions" class="scroll-mt-40">
                <ProductQuestions :goods-id="product.id" />
              </div>

              <div class="fixed inset-x-0 bottom-0 z-30 border-t border-gray-200 bg-white/95 py-3 ps-20 pe-4 shadow-lg backdrop-blur-sm lg:hidden dark:border-gray-800 dark:bg-gray-900/95">
                <div class="flex items-center gap-3">
                  <div class="min-w-0 flex-1">
                    <p v-if="savings > 0 && !needsVariant" class="text-xs">
                      <del class="text-gray-500 dark:text-gray-400">{{ formatCount(basePrice) }}</del>
                      <span class="ms-1 font-bold text-error">{{ formatCount(Math.round(discountPercent)) }}٪</span>
                    </p>
                    <p class="truncate text-lg font-black text-gray-900 dark:text-white">
                      {{ formatCount(finalPrice) }}
                      <span class="text-xs font-medium">تومان</span>
                    </p>
                  </div>
                  <UButton
                    color="primary"
                    size="lg"
                    class="shrink-0 justify-center rounded-xl"
                    :disabled="!canAddToCart"
                    @click="handleAddToCart"
                  >
                    {{ canAddToCart ? 'افزودن به سبد' : addToCartLabel }}
                  </UButton>
                </div>
              </div>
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
  { key: 'general', sections: infoSections.value.filter(({ key }) => !safetyFields.has(key)) },
  { key: 'safety', sections: infoSections.value.filter(({ key }) => safetyFields.has(key)) },
].filter(({ sections }) => sections.length))

const ingredientAmounts = computed(() =>
  product.value?.medicalInfoEnabled ? (product.value.info?.ingredientAmounts ?? []) : []
)
const healthCode = computed(() =>
  product.value?.medicalInfoEnabled ? product.value.info?.healthCode : null
)
const ingredientNumberFormatter = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 6 })
const formatIngredientNumber = (value) => ingredientNumberFormatter.format(value)
const keySpecs = computed(() => specs.value.slice(0, 4))

const hasOverview = computed(() => Boolean(product.value?.description) || specs.value.length > 0)

const lowStockCount = computed(() => {
  const available = unit.value?.availableQuantity
  return inStock.value && available != null && available > 0 && available <= 5 ? available : 0
})

const sectionLinks = computed(() => [
  hasOverview.value && { id: 'product-overview', label: 'معرفی و مشخصات' },
  infoGroups.value.some(({ key }) => key === 'general') && { id: 'product-usage', label: 'اطلاعات مصرف' },
  infoGroups.value.some(({ key }) => key === 'safety') && { id: 'product-safety', label: 'هشدارها' },
  ingredientAmounts.value.length > 0 && { id: 'product-ingredients', label: 'ترکیبات' },
  { id: 'product-reviews', label: 'نظرات' },
  goodsQuestionsEnabled.value && { id: 'product-questions', label: 'پرسش‌ها' },
].filter(Boolean))

// ---------- load ----------
const fetchProduct = async () => {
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
