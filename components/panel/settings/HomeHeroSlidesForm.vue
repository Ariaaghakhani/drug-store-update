<template>
  <UCard>
    <template #header>
      <h2 class="font-semibold">بنر صفحهٔ اصلی</h2>
      <p class="mt-1 text-sm text-gray-500">برای هر اسلاید تصویر انتخاب کنید و در صورت نیاز عنوان دکمه و لینک مقصد را وارد کنید. تصویر هنگام ذخیرهٔ بنر بارگذاری می‌شود.</p>
      <p class="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
        تصویر افقی حدود ۱۶۰۰ × ۶۰۰ پیکسل، ترجیحاً WebP و زیر ۳۰۰ کیلوبایت. سوژه را سمت چپ بگذارید و سمت راست را برای متن صفحه خلوت نگه دارید. تصویر با حفظ نسبت ابعاد در اندازهٔ بنر جا می‌گیرد.
      </p>
    </template>

    <p v-if="slides === undefined" class="text-sm text-gray-500">تنظیم بنر در نسخهٔ فعلی سرور در دسترس نیست.</p>
    <div v-if="slides !== undefined && previewSlides.length" class="min-w-0" aria-label="پیش‌نمایش بنر">
        <h3 class="text-sm font-semibold">پیش‌نمایش بنر</h3>
        <HeroSection :preview-slides="previewSlides" />
      </div>
    <form v-if="slides !== undefined" class="space-y-4" @submit.prevent="save">
      <fieldset
        v-for="(slide, index) in draft"
        :key="slide.id"
        :disabled="saving"
        class="grid min-w-0 gap-3 rounded-xl border border-gray-200 p-3 sm:grid-cols-2 dark:border-gray-700"
      >
        <legend class="px-2 text-sm font-semibold">اسلاید {{ (index + 1).toLocaleString('fa-IR') }}</legend>
        <UFormField label="تصویر بنر" required class="sm:col-span-2">
          <div class="flex flex-wrap items-center gap-2">
            <label class="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl bg-brand-50 px-3 text-sm font-medium text-brand-700 focus-within:ring-2 focus-within:ring-brand-500 dark:bg-brand-900 dark:text-brand-200">
              <UIcon name="i-heroicons-arrow-up-tray" />
              {{ slide.preview || slide.imageUrl ? 'تعویض تصویر' : 'انتخاب تصویر' }}
              <input type="file" accept="image/png,image/jpeg,image/webp" class="sr-only" :disabled="saving" @change="pickImage(slide, $event)" />
            </label>
            <UButton v-if="slide.preview || slide.imageUrl" type="button" color="error" variant="ghost" icon="i-heroicons-trash" class="min-h-10 rounded-xl" @click="removeImage(slide)">
              حذف تصویر
            </UButton>
          </div>
        </UFormField>
        <UFormField label="لینک مقصد">
          <UInput v-model.trim="slide.linkUrl" placeholder="/medications?onSale=true" dir="ltr" maxlength="1000" class="w-full" />
        </UFormField>
        <UFormField label="عنوان دکمه">
          <UInput v-model.trim="slide.linkLabel" placeholder="مشاهدهٔ تخفیف‌ها" maxlength="50" class="w-full" />
        </UFormField>
        <div class="flex flex-wrap gap-2 sm:col-span-2">
          <UButton type="button" size="sm" color="neutral" variant="soft" icon="i-heroicons-arrow-up" :disabled="index === 0" @click="moveUp(index)">
            انتقال به بالاتر
          </UButton>
          <UButton type="button" size="sm" color="error" variant="ghost" icon="i-heroicons-trash" @click="removeSlide(index)">
            حذف اسلاید
          </UButton>
        </div>
      </fieldset>
      <div class="flex flex-wrap gap-2">
        <UButton type="button" variant="soft" icon="i-heroicons-plus" :disabled="saving" @click="addSlide">
          افزودن اسلاید
        </UButton>
        <UButton type="submit" :loading="saving" :disabled="saving">ذخیرهٔ بنر</UButton>
      </div>
    </form>
  </UCard>
</template>

<script setup>
import { DEFAULT_HOME_HERO_SLIDES } from '~/utils/homeHeroSlides'
import { apiErrorMessage } from '~/utils/apiError'
import { safeLinkUrl } from '~/utils/safeLink'

const props = defineProps({ slides: { type: Array, default: undefined } })
const emit = defineEmits(['saved'])
const { $api } = useNuxtApp()
const toast = useAppToast()
const { refresh } = useStoreProfile()
const draft = ref([])
const saving = ref(false)
const previewSlides = computed(() =>
  draft.value
    .map(({ preview, imageUrl, linkUrl, linkLabel }) => ({
      imageUrl: preview || imageUrl,
      linkUrl,
      linkLabel,
    }))
    .filter((slide) => slide.imageUrl)
)
let nextId = 0

function draftSlide(slide) {
  return { ...slide, id: nextId++, file: null, preview: '' }
}

function resetDraft(slides) {
  draft.value.forEach(clearPreview)
  draft.value = (slides ?? DEFAULT_HOME_HERO_SLIDES).map(draftSlide)
}

resetDraft(props.slides)

function addSlide() {
  draft.value.push(draftSlide({ imageUrl: '', linkUrl: '', linkLabel: '' }))
}

function clearPreview(slide) {
  if (slide.preview) URL.revokeObjectURL(slide.preview)
  slide.preview = ''
  slide.file = null
}

function pickImage(slide, event) {
  const file = event.target.files?.[0]
  event.target.value = ''
  if (!file) return
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
    toast.error('تصویر باید PNG، JPEG یا WebP باشد.')
    return
  }
  clearPreview(slide)
  slide.file = file
  slide.preview = URL.createObjectURL(file)
}

function removeImage(slide) {
  clearPreview(slide)
  slide.imageUrl = ''
}

function removeSlide(index) {
  clearPreview(draft.value[index])
  draft.value.splice(index, 1)
}

onBeforeUnmount(() => draft.value.forEach(clearPreview))

function moveUp(index) {
  const [slide] = draft.value.splice(index, 1)
  draft.value.splice(index - 1, 0, slide)
}

async function save() {
  if (draft.value.some((slide) => !slide.file && !slide.imageUrl)) {
    toast.error('برای هر اسلاید تصویر انتخاب کنید یا اسلاید خالی را حذف کنید.')
    return
  }
  if (draft.value.some((slide) => slide.linkUrl && !safeLinkUrl(slide.linkUrl))) {
    toast.error('لینک مقصد باید با / شروع شود یا یک آدرس http یا https باشد.')
    return
  }
  saving.value = true
  try {
    const payload = {
      homeHeroSlides: draft.value.map(({ imageUrl, linkUrl, linkLabel }) => ({ imageUrl, linkUrl, linkLabel })),
    }
    const multipart = new FormData()
    multipart.append('profile', new Blob([JSON.stringify(payload)], { type: 'application/json' }))
    draft.value.forEach((slide, index) => {
      if (slide.file) multipart.append(`image-${index}`, slide.file)
    })
    const response = draft.value.some((slide) => slide.file)
      ? await $api.storeSettings.saveHomeBanner({ data: multipart })
      : await $api.storeSettings.saveStoreProfile({ data: payload })
    const { data } = response
    if (!Array.isArray(data.data?.homeHeroSlides)) throw new Error('Missing saved homepage slides')
    resetDraft(data.data.homeHeroSlides)
    emit('saved', data.data.homeHeroSlides)
    await refresh()
    toast.success('بنر ذخیره شد')
  } catch (error) {
    toast.error(apiErrorMessage(error, 'ذخیرهٔ بنر ناموفق بود. آدرس‌ها را بررسی کنید.'))
  } finally {
    saving.value = false
  }
}
</script>
