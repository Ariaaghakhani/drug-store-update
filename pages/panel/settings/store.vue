<!-- pages/panel/settings/store.vue -->
<template>
  <div class="space-y-5">
    <PanelPageHeader icon="i-heroicons-building-storefront" title="نوع" accent="فروشگاه" subtitle="نوع فعلی فروشگاه و قابلیت‌های کالا" />

    <SettingsTabs />

    <div v-if="loading" class="space-y-5">
      <UCard>
        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <USkeleton v-for="i in 5" :key="i" class="h-20 w-full rounded-xl" />
        </div>
      </UCard>
      <UCard>
        <div class="space-y-4">
          <USkeleton v-for="i in 4" :key="i" class="h-6 w-full rounded-lg" />
        </div>
      </UCard>
    </div>

    <UCard v-else-if="forbidden">
      <PanelEmptyState variant="forbidden" title="دسترسی به نوع فروشگاه ندارید" />
    </UCard>

    <UCard v-else-if="error">
      <PanelEmptyState variant="error" title="دریافت نوع فروشگاه ناموفق بود">
        <template #action>
          <UButton color="neutral" variant="soft" icon="i-heroicons-arrow-path" @click="load">
            تلاش دوباره
          </UButton>
        </template>
      </PanelEmptyState>
    </UCard>

    <template v-else>
      <UCard :ui="{ body: 'p-0' }">
        <div class="flex items-center gap-2 px-4 sm:px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <UIcon name="i-heroicons-building-storefront" class="w-4 h-4 text-brand-500 dark:text-brand-400" />
          <h2 class="text-sm font-medium text-gray-900 dark:text-white">الگوی فروشگاه</h2>
        </div>
        <p class="p-4 text-sm text-gray-700 sm:p-6 dark:text-gray-300">
          {{ STORE_TYPE_META[saved.storeType]?.label ?? saved.storeType }}
        </p>
      </UCard>

      <UCard :ui="{ body: 'p-0' }">
        <div class="flex items-center gap-2 px-4 sm:px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <UIcon name="i-heroicons-adjustments-horizontal" class="w-4 h-4 text-brand-500 dark:text-brand-400" />
          <h2 class="text-sm font-medium text-gray-900 dark:text-white">قابلیت‌های کالا</h2>
        </div>
        <div class="divide-y divide-gray-100 dark:divide-gray-800">
          <div v-for="flag in STORE_FLAG_ROWS" :key="flag.key" class="flex items-center gap-4 px-4 sm:px-6 py-4">
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-900 dark:text-white">{{ flag.label }}</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">{{ flag.help }}</p>
            </div>
            <USwitch
              v-model="draft[flag.key]"
              size="lg"
              :disabled="saving"
              :aria-label="flag.label"
              :ui="SWITCH_UI"
            />
          </div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 border-t border-gray-100 dark:border-gray-800">
          <p class="text-xs text-gray-500 dark:text-gray-400">
            سایر امکانات سایت (سبد خرید، کیف پول و غیره) در «تنظیمات عمومی» است.
          </p>
          <UButton color="primary" :loading="saving" :disabled="saving || !dirty" @click="save">
            ذخیره قابلیت‌ها
          </UButton>
        </div>
      </UCard>
      <HomeHeroSlidesForm :slides="heroSlides" @saved="heroSlides = $event" />
    </template>

  </div>
</template>

<script setup>
// The store type comes from the platform. This page edits the product flags.
import PanelPageHeader from '@/components/panel/PanelPageHeader.vue'
import PanelEmptyState from '@/components/panel/PanelEmptyState.vue'
import HomeHeroSlidesForm from '@/components/panel/settings/HomeHeroSlidesForm.vue'
import SettingsTabs from '@/components/panel/settings/SettingsTabs.vue'
import { apiErrorMessage, errorStatus } from '~/utils/apiError.js'
import { STORE_FLAG_ROWS, STORE_TYPE_META } from '~/utils/settingsMeta.js'
import { useStoreProfile } from '@/composables/useStoreProfile.js'

useHead({ title: 'نوع فروشگاه | تنظیمات فروشگاه' })

const app = useNuxtApp()
const toast = useAppToast()
const { refresh: refreshStoreProfile } = useStoreProfile()

// Brand teal switch (DESIGN_SYSTEM "USwitch"): never color="teal"
const SWITCH_UI = {
  base: 'data-[state=checked]:bg-brand-500 dark:data-[state=checked]:bg-brand-400 data-[state=unchecked]:bg-gray-300 dark:data-[state=unchecked]:bg-gray-600',
}

const FLAG_KEYS = STORE_FLAG_ROWS.map((flag) => flag.key)

const emptyDraft = () => ({
  storeType: 'GENERAL',
  batchRequired: false,
  expiryRequired: false,
  prescriptionEnabled: false,
  variantsEnabled: false,
})

const heroSlides = ref()
const saved = ref(emptyDraft())
const draft = reactive(emptyDraft())
const loading = ref(true)
const error = ref(false)
const forbidden = ref(false)
const saving = ref(false)

const dirty = computed(
  () => FLAG_KEYS.some((key) => draft[key] !== saved.value[key])
)

const applyProfile = (profile) => {
  const next = {
    storeType: profile?.storeType ?? 'GENERAL',
    batchRequired: Boolean(profile?.batchRequired),
    expiryRequired: Boolean(profile?.expiryRequired),
    prescriptionEnabled: Boolean(profile?.prescriptionEnabled),
    variantsEnabled: Boolean(profile?.variantsEnabled),
  }
  saved.value = { ...next }
  Object.assign(draft, next)
}

const load = async () => {
  loading.value = true
  error.value = false
  forbidden.value = false
  try {
    const res = await app.$api.storefront.getStoreProfile()
    applyProfile(res.data.data)
    heroSlides.value = res.data.data?.homeHeroSlides
  } catch (e) {
    if (errorStatus(e) === 403) forbidden.value = true
    else error.value = true
  } finally {
    loading.value = false
  }
}

const save = async () => {
  saving.value = true
  try {
    const res = await app.$api.storeSettings.saveStoreProfile({
      data: {
        batchRequired: draft.batchRequired,
        expiryRequired: draft.expiryRequired,
        prescriptionEnabled: draft.prescriptionEnabled,
        variantsEnabled: draft.variantsEnabled,
      },
    })
    applyProfile(res.data.data)
    toast.success('قابلیت‌ها ذخیره شدند')
    await refreshStoreProfile()
  } catch (e) {
    toast.error(apiErrorMessage(e, 'ذخیره قابلیت‌ها ناموفق بود'))
  } finally {
    saving.value = false
  }
}

onMounted(load)
</script>
