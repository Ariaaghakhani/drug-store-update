<template>
  <header
    class="sticky top-0 z-50 border-b border-gray-100 duration-300 bg-white/95 backdrop-blur-sm dark:bg-gray-900 dark:border-b-brand-700/50 md:border-b-0 md:dark:border-b-0 md:bg-transparent md:backdrop-blur-none md:dark:bg-transparent"
  >
    <div class="mx-auto px-4 md:max-w-[100rem] md:px-6 md:pt-3 lg:px-8">
      <div class="flex h-16 items-center justify-between gap-4 md:gap-6 md:rounded-full md:bg-white md:px-4 md:shadow-sm md:dark:bg-gray-800 md:dark:ring-1 md:dark:ring-inset md:dark:ring-brand-700/70 lg:px-6">
        <div class="flex shrink-0 items-center gap-1 md:hidden">
          <!-- Mobile Menu Toggle -->
          <button
            class="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-teal-700 dark:text-teal-300 hover:text-teal-500 dark:hover:text-teal-200 hover:bg-teal-50 dark:hover:bg-teal-950 transition-all"
            aria-label="منو"
            :aria-expanded="mobileMenuOpen"
            @click="toggleMobileMenu"
          >
            <UIcon name="i-heroicons-bars-3" class="w-5 h-5" />
          </button>
          <NuxtLink to="/" class="flex-shrink-0">
            <BrandLogo text-class="text-xl lg:text-2xl" />
          </NuxtLink>
        </div>

        <div class="hidden flex-1 items-center gap-2 md:flex lg:gap-6">
          <NuxtLink
            to="/"
            aria-label="صفحه اصلی کپسول"
            class="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500"
          >
            <BrandLogo :size="42" text-class="text-xl xl:text-2xl" />
          </NuxtLink>

          <span aria-hidden="true" class="h-8 w-px shrink-0 bg-teal-200 dark:bg-[#2b494f]" />

          <nav aria-label="منوی اصلی" class="flex min-w-0 items-center gap-0.5 whitespace-nowrap lg:gap-2">
            <template v-for="item in desktopNavItems" :key="item.title">
              <ProductMegaMenu v-if="item.productCategories" :categories="menuCategoryTree" />
              <NuxtLink v-else-if="!item.menu" v-slot="{ href, navigate, isExactActive }" :to="item.route" custom>
                <a
                  :href="href"
                  :aria-current="isExactActive && (!item.route.query || $route.query.search === item.route.query.search) ? 'page' : undefined"
                  class="relative flex h-11 items-center rounded-t-lg px-1.5 text-xs font-semibold text-slate-700 transition-colors hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-teal-500 aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:bottom-0 aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-teal-500 lg:px-3 lg:text-sm dark:text-[#dce9e9] dark:hover:text-[#60cec9]"
                  @click="navigate"
                >
                  {{ item.title }}
                </a>
              </NuxtLink>

              <UDropdownMenu
                v-else
                dir="rtl"
                :items="item.menu"
                :content="{ side: 'bottom', align: 'start', sideOffset: 14 }"
                :ui="desktopMenuUi"
              >
                <template #default="{ open }">
                  <button
                    type="button"
                    class="flex h-11 items-center gap-1 rounded-full px-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-teal-500 data-[state=open]:bg-teal-50 data-[state=open]:text-teal-700 lg:gap-2 lg:px-3 lg:text-sm dark:text-[#dce9e9] dark:hover:bg-[#19383f] dark:data-[state=open]:bg-[#19383f] dark:data-[state=open]:text-white"
                  >
                    {{ item.title }}
                    <UIcon
                      name="i-heroicons-chevron-down"
                      aria-hidden="true"
                      class="size-4 shrink-0 transition-transform"
                      :class="{ 'rotate-180': open }"
                    />
                  </button>
                </template>
              </UDropdownMenu>
            </template>
          </nav>
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-1 lg:gap-2 text-[#008e88] dark:text-[#a3f7f5] md:max-lg:min-w-0 md:max-lg:[&>:not(:first-child)]:shrink-0">
          <!-- Search -->
          <HeaderSearch class="md:max-lg:min-w-10 md:max-lg:[&>button]:max-w-full" />

          <!-- Cart -->
          <UTooltip text="سبد خرید" arrow :ui="actionTooltipUi">
            <button
              ref="cartButton"
              class="relative flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-teal-50 dark:hover:bg-teal-950 bg-[#e9f9f7] hover:bg-teal-100 dark:bg-[#105d60] dark:text-white dark:hover:bg-teal-700"
              aria-label="سبد خرید"
              @click="toggleCartDropdown"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 2h3l3.2 12h12a1.5 1.5 0 0 0 1.4-1L23 6 5 4.5M7.2 14Q4 15 4 17h17M7 21a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 1 1 2.4 0M20.5 21a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 1 1 2.4 0" /></svg>
              <span
                v-if="cartItemsCount > 0"
                class="absolute top-1 left-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center leading-none"
              >
                {{ cartItemsCount }}
              </span>
            </button>
          </UTooltip>

          <UTooltip v-if="wishlistEnabled" text="علاقه‌مندی‌ها" arrow :ui="actionTooltipUi">
            <NuxtLink
              to="/wishlist"
              class="relative flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-teal-50 dark:hover:bg-teal-950 dark:text-[#63eee6]"
              :aria-label="wishlistCount ? `علاقه‌مندی‌ها، ${formatCount(wishlistCount)} مورد` : 'علاقه‌مندی‌ها'"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21C9 18 1.5 13.5 1.5 8A5.7 5.7 0 0 1 12 5a5.7 5.7 0 0 1 10.5 3c0 5.5-7.5 10-10.5 13Z" /></svg>
              <span
                v-if="wishlistCount > 0"
                aria-hidden="true"
                class="absolute top-1 left-1 min-w-[18px] rounded-full bg-red-500 px-1.5 py-0.5 text-center text-xs font-bold leading-none text-white"
              >
                {{ formatCount(wishlistCount) }}
              </span>
            </NuxtLink>
          </UTooltip>

          <!-- User Profile -->
          <UTooltip text="حساب کاربری" arrow :ui="actionTooltipUi">
            <button
              class="hidden sm:flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-teal-50 dark:hover:bg-teal-950"
              aria-label="پروفایل کاربری"
              @click="goToPanel"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.5 6a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM2.5 21c0-11 19-11 19 0Q12 24 2.5 21Z" /></svg>
            </button>
          </UTooltip>

          <UTooltip text="پشتیبانی" arrow :ui="actionTooltipUi">
            <NuxtLink to="/supports" class="hidden md:flex items-center gap-2 rounded-lg px-2 h-10 font-semibold hover:bg-teal-50 dark:text-[#56e4dc] dark:hover:bg-teal-950">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17V10a9 9 0 0 1 18 0v8q0 4-6 4h-2M3 13h4v6H4q-1 0-1-2ZM21 13h-4v6h4" /></svg>
              پشتیبانی
            </NuxtLink>
          </UTooltip>
          <span aria-hidden="true" class="hidden md:block h-9 w-px bg-teal-200 dark:bg-teal-400" />

          <!-- Dark Mode Toggle - Desktop only -->
          <UTooltip :text="colorMode === 'dark' ? 'فعال کردن حالت روشن' : 'فعال کردن حالت تیره'" arrow :ui="actionTooltipUi">
            <button
              class="hidden md:flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-teal-50 dark:hover:bg-teal-950 dark:text-[#c2ffff]"
              aria-label="تغییر تم"
              @click="toggleDarkMode"
            >
              <UIcon
                :name="
                  colorMode === 'dark' ? 'i-heroicons-sun' : 'i-heroicons-moon'
                "
                :class="colorMode === 'dark' ? 'size-8' : 'size-7'"
              />
            </button>
          </UTooltip>
        </div>
      </div>
    </div>

    <!-- Cart Dropdown - Positioned outside container -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-all duration-200 ease-out"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-2"
      >
        <div
          v-if="cartStore.isOpen"
          ref="cartDropdown"
          dir="rtl"
          class="fixed font-storefront w-96 max-w-[calc(100vw-2rem)] bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800 z-[60]"
          :style="cartDropdownStyle"
          @click.stop
        >
          <!-- Dropdown Header -->
          <div
            class="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800"
          >
            <div class="flex items-center gap-2">
              <UIcon
                name="i-heroicons-shopping-cart"
                class="w-5 h-5 text-teal-500"
              />
              <h3 class="text-base font-bold text-gray-900 dark:text-white">
                سبد خرید
              </h3>
              <span class="text-sm text-gray-500 dark:text-gray-400">
                ({{ cartItemsCount }} مورد)
              </span>
            </div>
            <button
              class="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              @click="closeCartDropdown"
            >
              <UIcon name="i-heroicons-x-mark" class="w-5 h-5" />
            </button>
          </div>

          <!-- Cart Items -->
          <div v-if="cartStore.hasItems" class="max-h-96 overflow-y-auto">
            <div
              v-for="item in cartStore.items"
              :key="item.id"
              class="flex gap-3 p-4 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <div
                class="w-16 h-16 flex-shrink-0 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden"
              >
                <NuxtImg
                  v-if="item.image"
                  :src="item.image"
                  :alt="item.name"
                  class="w-full h-full object-cover"
                />
                <div
                  v-else
                  class="w-full h-full flex items-center justify-center"
                >
                  <UIcon
                    name="i-heroicons-photo"
                    class="w-8 h-8 text-gray-400"
                  />
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <h4
                  class="text-sm font-semibold text-gray-900 dark:text-white truncate"
                >
                  {{ item.nameFa }}
                </h4>
                <p
                  class="text-sm font-bold text-teal-600 dark:text-teal-400 mt-1"
                >
                  {{ formatPrice(item.price * item.quantity) }} تومان
                </p>
                <!-- Quantity Controls -->
                <div class="flex items-center gap-2 mt-4">
                  <button
                    class="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-teal-100 dark:hover:bg-teal-900 hover:text-teal-600 dark:hover:text-teal-400 transition-all"
                    @click.stop="incrementQuantity(item.id)"
                  >
                    <UIcon name="i-heroicons-plus" class="w-4 h-4" />
                  </button>
                  <span
                    class="text-sm font-semibold text-gray-900 dark:text-white min-w-[2rem] text-center"
                  >
                    {{ item.quantity.toLocaleString('fa-IR') }}
                  </span>
                  <button
                    class="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-teal-100 dark:hover:bg-teal-900 hover:text-teal-600 dark:hover:text-teal-400 transition-all"
                    @click.stop="decrementQuantity(item.id)"
                  >
                    <UIcon name="i-heroicons-minus" class="w-4 h-4" />
                  </button>
                </div>
              </div>
              <button
                class="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950 transition-all"
                @click.stop="removeFromCart(item.id)"
              >
                <UIcon name="i-heroicons-trash" class="w-4 h-4" />
              </button>
            </div>
          </div>

          <!-- Empty State -->
          <div v-else class="p-8 text-center">
            <UIcon
              name="i-heroicons-shopping-cart"
              class="w-16 h-16 text-gray-300 dark:text-gray-700 mx-auto mb-3"
            />
            <p class="text-gray-500 dark:text-gray-400 text-sm">
              سبد خرید شما خالی است
            </p>
          </div>

          <!-- Dropdown Footer -->
          <div
            v-if="cartStore.hasItems"
            class="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-800"
          >
            <div class="flex items-center justify-between mb-4">
              <span
                class="text-sm font-semibold text-gray-700 dark:text-gray-300"
              >
                جمع کل:
              </span>
              <span class="text-lg font-bold text-teal-600 dark:text-teal-400">
                {{ formatPrice(cartStore.subtotal) }} تومان
              </span>
            </div>
            <NuxtLink
              to="/cart"
              class="w-full h-11 flex items-center justify-center rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold transition-all"
              @click="closeCartDropdown"
            >
              مشاهده سبد خرید
              <UIcon name="i-heroicons-arrow-left" class="w-4 h-4 mr-2" />
            </NuxtLink>
          </div>
        </div> </Transition
    ></Teleport>

    <!-- Mobile Menu -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-full"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-300 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-full"
      >
        <div
          v-if="mobileMenuOpen"
          dir="rtl"
          class="fixed inset-0 z-[80] h-[100dvh] w-full font-storefront md:hidden"
          @keydown.esc="closeMobileMenu"
          @click="closeMobileMenu"
        >
          <!-- Backdrop -->
          <div
            class="absolute inset-0 bg-black/50"
            @click.stop="closeMobileMenu"
          />

          <!-- Menu Panel -->
          <div
            role="dialog"
            aria-modal="true"
            aria-label="منوی اصلی"
            class="absolute top-0 right-0 flex h-full w-full flex-col bg-white shadow-2xl dark:bg-gray-900"
            @click.stop
          >
            <!-- Menu Header -->
            <div
              class="flex shrink-0 bg-white dark:bg-gray-900 items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-800"
            >
              <NuxtLink to="/" aria-label="صفحه اصلی" class="inline-flex rounded-lg" @click="closeMobileMenu">
                <BrandLogo :size="32" text-class="text-lg" />
              </NuxtLink>
              <button
                ref="mobileMenuClose"
                type="button"
                aria-label="بستن منو"
                class="p-2 rounded-lg text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                @click="closeMobileMenu"
              >
                <UIcon name="i-heroicons-x-mark" class="w-6 h-6" />
              </button>
            </div>

            <!-- Menu Items -->
            <nav aria-label="منوی موبایل" class="mobile-menu-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain bg-white p-4 dark:bg-gray-900">
              <div dir="rtl">
                <template v-for="item in navItems" :key="item.title">
                  <!-- Regular Menu Item -->
                  <NuxtLink
                    v-if="!item.menu && !item.productCategories"
                    :to="item.route"
                    class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-900 dark:text-gray-100 hover:bg-teal-50 dark:hover:bg-teal-950 hover:text-teal-600 dark:hover:text-teal-400 transition-all"
                    @click="closeMobileMenu"
                  >
                    <UIcon :name="item.icon" class="w-5 h-5" />
                    <span class="font-semibold">{{ item.title }}</span>
                  </NuxtLink>

                  <!-- Menu Item with Submenu -->
                  <div v-else class="mb-2">
                    <button
                      class="flex items-center justify-between w-full px-4 py-3 rounded-xl text-gray-900 dark:text-gray-100 hover:bg-teal-50 dark:hover:bg-teal-950 hover:text-teal-600 dark:hover:text-teal-400 transition-all"
                      :class="item.productCategories && activeMobileDropdown === item.title ? 'bg-teal-100 text-teal-900 dark:bg-teal-900' : ''"
                      :aria-expanded="activeMobileDropdown === item.title"
                      @click="toggleMobileDropdown(item.title)"
                    >
                      <div class="flex items-center gap-3">
                        <UIcon :name="item.icon" class="w-5 h-5" />
                        <span class="font-semibold">{{ item.title }}</span>
                      </div>
                      <UIcon
                        name="i-heroicons-chevron-down"
                        class="w-4 h-4 transition-transform"
                        :class="{
                          'rotate-180': activeMobileDropdown === item.title,
                        }"
                      />
                    </button>

                    <!-- Submenu Items -->
                    <Transition
                      enter-active-class="transition-all duration-200"
                      enter-from-class="opacity-0 max-h-0"
                      enter-to-class="opacity-100 max-h-96"
                      leave-active-class="transition-all duration-200"
                      leave-from-class="opacity-100 max-h-96"
                      leave-to-class="opacity-0 max-h-0"
                    >
                      <div
                        v-if="activeMobileDropdown === item.title"
                        :class="item.productCategories ? 'mt-2 overflow-hidden' : 'mr-4 mt-1 overflow-hidden'"
                      >
                        <template v-if="item.productCategories">
                          <NuxtLink to="/medications" class="mb-2 flex items-center gap-2 rounded-xl border border-teal-100 bg-teal-50 px-3 py-3 text-sm font-bold text-teal-800 hover:bg-teal-100 dark:border-teal-900 dark:bg-teal-950 dark:text-teal-300" @click="closeMobileMenu">
                            <UIcon name="i-heroicons-squares-2x2" class="size-4" />
                            همه محصولات
                          </NuxtLink>
                          <MobileCategoryMenu :categories="menuCategoryTree" @navigate="closeMobileMenu" />
                        </template>
                        <NuxtLink
                          v-for="subItem in item.menu"
                          :key="subItem.to"
                          :to="subItem.to"
                          class="flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-teal-50 dark:hover:bg-teal-950 hover:text-teal-600 dark:hover:text-teal-400 transition-all"
                          @click="closeMobileMenu"
                        >
                          <UIcon
                            v-if="subItem.icon"
                            :name="subItem.icon"
                            class="w-4 h-4"
                          />
                          {{ subItem.label }}
                        </NuxtLink>
                      </div>
                    </Transition>
                  </div>
                </template>

                <!-- Divider -->
                <div class="my-4 border-t border-gray-200 dark:border-gray-700" />

                <!-- User Profile - Mobile only -->
                <button
                  class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-900 dark:text-gray-100 hover:bg-teal-50 dark:hover:bg-teal-950 hover:text-teal-600 dark:hover:text-teal-400 transition-all w-full text-right"
                  @click="goToPanel"
                >
                  <UIcon name="i-heroicons-user" class="w-5 h-5" />
                  <span class="font-semibold">پروفایل کاربری</span>
                </button>

                <!-- Dark Mode Toggle - Mobile only -->
                <button
                  class="flex items-center w-full gap-3 px-4 py-3 rounded-xl text-gray-900 dark:text-gray-100 hover:bg-teal-50 dark:hover:bg-teal-950 hover:text-teal-600 dark:hover:text-teal-400 transition-all"
                  @click="toggleDarkMode"
                >
                  <UIcon
                    :name="
                      colorMode === 'dark' ? 'i-heroicons-sun' : 'i-heroicons-moon'
                    "
                    class="w-5 h-5"
                  />
                  <span class="font-semibold">
                    {{ colorMode === 'dark' ? 'حالت روز' : 'حالت شب' }}
                  </span>
                </button>

                <div class="px-4 py-3 w-full">
                  <UButton to="/supports" class="p-4 text-sm" icon="mdi-headset">
                    تماس با پشتیبانی
                  </UButton>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<script>
import { useCartStore } from '~/stores/cart'

export default {
  name: 'AppHeader',
  setup() {
    const cartStore = useCartStore()
    const { wishlistEnabled } = useStoreProfile()
    const { tree: categoryTree } = useStoreCategories()
    const app = useNuxtApp()
    const { formatCount } = useFormat()
    const guest = useGuestWishlist()
    const accountIds = ref([])
    const wishlistCount = computed(() => {
      const guestIds = guest.items.value.map(({ goodsId }) => goodsId)
      return new Set(guest.loggedIn.value ? [...accountIds.value, ...guestIds] : guestIds).size
    })

    onMounted(() => {
      guest.load()
      watch([guest.loggedIn, wishlistEnabled, guest.accountRevision], async ([loggedIn, enabled], _, onCleanup) => {
        if (!loggedIn || !enabled) {
          accountIds.value = []
          return
        }

        let stale = false
        onCleanup(() => { stale = true })
        try {
          await guest.merge()
          if (stale) return
          const response = await app.$api.storefront.listWishlistIds()
          if (!stale) accountIds.value = response.data.data ?? []
        } catch {
          // Keep the last known count if the request fails.
        }
      }, { immediate: true })
    })

    const desktopMenuUi = {
      content: 'w-56 rounded-2xl bg-white p-2 font-storefront shadow-xl ring-1 ring-teal-100 dark:bg-[#102629] dark:ring-0',
      item: 'min-h-11 rounded-lg px-3 text-sm font-semibold text-slate-700 before:rounded-lg data-highlighted:before:bg-teal-50 dark:text-[#dce9e9] dark:data-highlighted:before:bg-[#19383f]',
    }
    const actionTooltipUi = {
      content: 'z-[70] h-auto rounded-lg bg-teal-950 px-3 py-1.5 text-xs font-medium text-white shadow-lg ring-0',
      arrow: 'fill-teal-950',
    }
    return { cartStore, wishlistEnabled, wishlistCount, formatCount, actionTooltipUi, desktopMenuUi, categoryTree }
  },
  data() {
    return {
      mobileMenuOpen: false,
      cartDropdownOpen: false,
      activeMobileDropdown: null,
      cartDropdownStyle: {},
      navItems: [
        {
          title: 'محصولات',
          route: '/medications',
          icon: 'i-heroicons-beaker',
          productCategories: true,
        },
        {
          title: 'سلامت و تندرستی',
          route: '/wellness',
          icon: 'i-heroicons-sparkles',
          menu: [
            {
              label: 'مقالات سلامت',
              to: '/wellness/articles',
              icon: 'i-heroicons-newspaper',
            },
            {
              label: 'راهنمای تغذیه',
              to: '/wellness/nutrition',
              icon: 'i-heroicons-cake',
            },
            {
              label: 'ورزش و تناسب اندام',
              to: '/wellness/fitness',
              icon: 'i-heroicons-bolt',
            },
          ],
        },
        {
          title: 'محصولات سلامت',
          route: '/products',
          icon: 'i-heroicons-heart',
        },

        {
          title: 'درباره ما',
          route: '/about',
          icon: 'i-heroicons-information-circle',
        },
      ],
    }
  },

  computed: {
    menuCategoryTree() {
      const visible = (categories) => categories.flatMap((category) => {
        const children = visible(category.children ?? [])
        // A hidden category can still have children explicitly selected for the menu.
        return category.showInMenu === false ? children : [{ ...category, children }]
      })
      return visible(this.categoryTree)
    },

    desktopNavItems() {
      const [products, wellness, , about] = this.navItems
      return [
        products,
        {
          title: wellness.title,
          menu: [{ label: 'مقالات سلامت', to: '/blog' }],
        },
        {
          title: 'مکمل و مراقبت',
          route: { path: '/medications', query: { search: 'مکمل' } },
        },
        about,
      ]
    },

    colorMode() {
      return useColorMode().value
    },

    cartItemsCount() {
      return this.cartStore.itemCount
    },
  },

  watch: {
    'cartStore.items.length': {
      handler(newLength, oldLength) {
        if (newLength > oldLength) {
          this.cartDropdownOpen = true
          // Auto-close after 3 seconds
          setTimeout(() => {
            this.cartDropdownOpen = false
          }, 3000)
        }
      },
    },

    'cartStore.isOpen': {
      handler(isOpen) {
        if (isOpen) {
          this.$nextTick(() => {
            this.updateCartDropdownPosition()
          })
        }
      },
      immediate: true,
    },
  },

  mounted() {
    document.addEventListener('click', this.handleClickOutside)
    window.addEventListener('resize', this.handleResize)
    this.cartStore.loadCartItems()
  },

  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside)
    window.removeEventListener('resize', this.handleResize)
    document.body.style.overflow = ''
  },

  methods: {
    goToPanel() {
      if (this.$auth.loggedIn) {
        // User is authenticated, navigate to panel
        navigateTo('/panel')
      } else {
        // User not authenticated, redirect to login with return URL
        navigateTo('/login?redirect=/panel')
      }

      // Close mobile menu if open
      if (this.mobileMenuOpen) {
        this.closeMobileMenu()
      }
    },

    toggleDarkMode() {
      const colorMode = useColorMode()
      colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
    },

    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
      if (this.mobileMenuOpen) {
        document.body.style.overflow = 'hidden'
        this.$nextTick(() => this.$refs.mobileMenuClose?.focus())
      } else {
        document.body.style.overflow = ''
      }
    },

    closeMobileMenu() {
      this.mobileMenuOpen = false
      this.activeMobileDropdown = null
      document.body.style.overflow = ''
    },

    toggleCartDropdown() {
      this.cartStore.isOpen = !this.cartStore.isOpen
      if (this.cartStore.isOpen) {
        this.$nextTick(() => {
          this.updateCartDropdownPosition()
        })
      }
    },

    closeCartDropdown() {
      this.cartStore.isOpen = false
    },

    updateCartDropdownPosition() {
      if (this.$refs.cartButton) {
        const isMobile = window.innerWidth < 768

        if (isMobile) {
          // On mobile, center the dropdown horizontally and position below header
          this.cartDropdownStyle = {
            top: '80px', // Below the header
            left: '50%',
            transform: 'translateX(-50%)',
          }
        } else {
          // On desktop, position relative to cart button
          const buttonRect = this.$refs.cartButton.getBoundingClientRect()
          this.cartDropdownStyle = {
            top: `${buttonRect.bottom + 18}px`,
            left: `${buttonRect.right - 192}px`, // 384px is w-96 (half width)
          }
        }
      }
    },

    toggleMobileDropdown(title) {
      this.activeMobileDropdown =
        this.activeMobileDropdown === title ? null : title
    },

    removeFromCart(productId) {
      this.cartStore.removeItem(productId)
    },

    incrementQuantity(productId) {
      this.cartStore.incrementQuantity(productId)
    },

    decrementQuantity(productId) {
      this.cartStore.decrementQuantity(productId)
    },

    formatPrice(price) {
      return new Intl.NumberFormat('fa-IR').format(price)
    },

    handleClickOutside(event) {
      const target = event.target
      const cartButton = this.$refs.cartButton
      const cartDropdown = this.$refs.cartDropdown

      // Handle cart dropdown
      if (this.cartStore.isOpen) {
        if (
          cartButton &&
          cartDropdown &&
          !cartButton.contains(target) &&
          !cartDropdown.contains(target)
        ) {
          this.closeCartDropdown()
        }
      }
    },

    handleResize() {
      if (this.mobileMenuOpen && window.matchMedia('(min-width: 768px)').matches) this.closeMobileMenu()
      if (this.cartStore.isOpen) {
        this.updateCartDropdownPosition()
      }
    },
  },
}
</script>

<style scoped>
.mobile-menu-scroll {
  direction: ltr;
  scrollbar-width: thin;
  scrollbar-color: #75c4bf transparent;
}

.mobile-menu-scroll::-webkit-scrollbar {
  width: 7px;
}

.mobile-menu-scroll::-webkit-scrollbar-thumb {
  background: #75c4bf;
  border-radius: 999px;
}

:deep(button[role='menuitem']) {
  outline: none !important;
  box-shadow: none !important;
  ring: 0 !important;
}

:deep(button[role='menuitem']:focus) {
  outline: none !important;
  box-shadow: none !important;
  ring: 0 !important;
}

:deep(button[role='menuitem']:focus-visible) {
  outline: none !important;
  box-shadow: none !important;
  ring: 0 !important;
}
</style>
