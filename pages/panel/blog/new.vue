<!-- pages/panel/blog/new.vue -->
<template>
  <div class="space-y-5">
    <PanelPageHeader
      icon="i-heroicons-newspaper"
      title="پست"
      accent="جدید"
      subtitle="پست تازه به‌صورت پیش‌نویس ساخته می‌شود و تا انتشار در سایت دیده نمی‌شود"
    >
      <template #actions>
        <UButton
          type="submit"
          form="blog-post-form"
          color="primary"
          size="lg"
          icon="i-heroicons-check"
          :loading="saving"
        >
          ساخت پیش‌نویس
        </UButton>
      </template>
    </PanelPageHeader>

    <UCard>
      <BlogPostForm :post="null" :busy="saving" @submit="create" />
    </UCard>

    <UCard>
      <FilePickButton label="انتخاب عکس‌های پست" accept="image/jpeg,image/png,image/webp"
        multiple :disabled="saving" @pick="addImages" />
      <BlogImagePreviews :images="pendingImages" :disabled="saving" @remove="removeImage" />
    </UCard>
  </div>
</template>

<script setup>
import BlogImagePreviews from '@/components/panel/blog/BlogImagePreviews.vue'
import { useBlogImageQueue } from '@/composables/useBlogImageQueue.js'
import FilePickButton from '@/components/panel/FilePickButton.vue'
import PanelPageHeader from '@/components/panel/PanelPageHeader.vue'
import BlogPostForm from '@/components/panel/blog/BlogPostForm.vue'
import { apiErrorMessage } from '~/utils/apiError.js'

const app = useNuxtApp()
const toast = useAppToast()

const saving = ref(false)

const { pendingImages, addImages, removeImage, imageFormData } = useBlogImageQueue()

// Creates a DRAFT and opens its editor
const create = async (body) => {
  if (saving.value) return
  saving.value = true
  try {
    const res = await app.$api.contentAdmin.createBlogPost({ data: body })
    if (pendingImages.value.length) {
      try {
        await app.$api.contentAdmin.uploadBlogImages(res.data.data.id, { data: imageFormData() })
        toast.success('پیش‌نویس و عکس‌ها ذخیره شدند')
      } catch (error) {
        toast.error(apiErrorMessage(error, 'پیش‌نویس ساخته شد. عکس‌ها را در ویرایش پست دوباره اضافه کنید.'))
      }
    } else {
      toast.success('پیش‌نویس ساخته شد')
    }
    await navigateTo(`/panel/blog/${res.data.data.id}`)
  } catch (e) {
    toast.error(apiErrorMessage(e, 'ساخت پست ناموفق بود'))
  } finally {
    saving.value = false
  }
}

useHead({ title: 'پست جدید | وبلاگ | پنل مدیریت' })
</script>
