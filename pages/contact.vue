<template>
  <InfoPage title="تماس با ما" accent="تماس" icon="i-heroicons-envelope" subtitle="پیام خود را بنویسید؛ پشتیبانی در اسرع وقت پاسخ می‌دهد.">
    <div class="space-y-6">
      <div v-if="sent" class="rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center dark:border-gray-800 dark:bg-gray-900">
        <UIcon name="i-heroicons-check-circle" class="w-20 h-20 text-success mx-auto" />
        <h2 class="text-xl font-black text-gray-900 dark:text-white mt-4 mb-2">پیام شما ارسال شد</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">از تماس شما سپاسگزاریم.</p>
        <UButton to="/" color="primary" icon="i-heroicons-home">بازگشت به صفحه اصلی</UButton>
      </div>

      <section v-else aria-labelledby="contact-form-heading" class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8 dark:border-gray-800 dark:bg-gray-900">
        <h2 id="contact-form-heading" class="mb-5 text-lg font-black text-gray-900 dark:text-white">ارسال <span class="text-brand-500 dark:text-brand-400">پیام</span></h2>
        <form class="space-y-4" novalidate @submit.prevent="submit">
          <UFormField label="نام و نام خانوادگی" required :error="errors.fullName">
            <UInput v-model="form.fullName" maxlength="100" class="w-full" @update:model-value="clearError('fullName')" />
          </UFormField>
          <div class="grid sm:grid-cols-2 gap-4">
            <UFormField label="شماره موبایل" :error="errors.phone">
              <UInput v-model="form.phone" inputmode="tel" dir="ltr" class="w-full" @update:model-value="clearError('phone', 'email')" />
            </UFormField>
            <UFormField label="ایمیل" :error="errors.email">
              <UInput v-model="form.email" type="email" dir="ltr" maxlength="100" class="w-full" @update:model-value="clearError('phone', 'email')" />
            </UFormField>
          </div>
          <UFormField label="موضوع" required :error="errors.subject">
            <UInput v-model="form.subject" maxlength="200" class="w-full" @update:model-value="clearError('subject')" />
          </UFormField>
          <UFormField label="پیام" required :error="errors.message">
            <UTextarea v-model="form.message" :rows="6" maxlength="5000" class="w-full" @update:model-value="clearError('message')" />
          </UFormField>
          <!-- Honeypot: the backend `website` field must stay empty; hidden from real users -->
          <input v-model="form.website" type="text" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />
          <p class="text-xs text-gray-500 dark:text-gray-400">وارد کردن حداقل یکی از شماره موبایل یا ایمیل الزامی است.</p>
          <CaptchaField ref="captchaField" v-model="captcha" :error="captchaError" />
          <UButton type="submit" block size="lg" color="primary" :loading="sending">ارسال پیام</UButton>
        </form>
      </section>

      <StoreLocationCard />
    </div>
  </InfoPage>
</template>

<script setup>
import { validateContactForm, normalizeIranianMobile } from '@/utils/validations.js'

const app = useNuxtApp()
const toast = useAppToast()

const form = reactive({ fullName: '', phone: '', email: '', subject: '', message: '', website: '' })
// Errors stay empty (no red outline) until a submit attempt; each field's error clears as the user edits it
const errors = reactive({})
const sending = ref(false)
const sent = ref(false)
// Captcha is shown only when the store requires it; a failed status call leaves it hidden (never blocks the form)
const captcha = ref({ captchaId: null, captchaAnswer: null })
const captchaField = ref(null)
const captchaError = ref('')

function clearError(...keys) {
  keys.forEach((key) => { errors[key] = undefined })
}

async function submit() {
  const result = validateContactForm(form)
  clearError(...Object.keys(errors))
  Object.assign(errors, result.errors)
  if (!result.isValid) return

  captchaError.value = ''
  sending.value = true
  try {
    await app.$api.storefront.sendContactMessage({
      data: {
        fullName: form.fullName.trim(),
        phone: normalizeIranianMobile(form.phone) || undefined,
        email: form.email.trim() || undefined,
        subject: form.subject.trim(),
        message: form.message.trim(),
        website: form.website,
        ...captcha.value,
      },
    })
    sent.value = true
  } catch (error) {
    const errorCode = error?.response?.data?.errorCode
    if (typeof errorCode === 'string' && errorCode.startsWith('captcha.')) {
      captchaError.value = 'کد امنیتی نادرست است'
      captchaField.value?.force()
    } else {
      // 429 = the backend rate limit
      toast.error(
        error?.response?.status === 429 ? 'تعداد درخواست‌ها زیاد است' : 'ارسال پیام ناموفق بود',
        error?.response?.data?.message
      )
    }
    // Captcha challenges are single-use, so every failed submit needs a fresh one
    captchaField.value?.reset()
  } finally {
    sending.value = false
  }
}

useHead({ title: 'تماس با ما | داروخانه آنلاین' })
</script>
