import { onBeforeUnmount, ref } from 'vue'

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export function useBlogImageQueue() {
  const toast = useAppToast()
  const pendingImages = ref([])

  function addImages(files) {
    const images = files.filter((file) => IMAGE_TYPES.includes(file.type))
    if (images.length !== files.length) toast.error('فقط عکس‌های JPG، PNG و WebP پذیرفته می‌شوند')
    pendingImages.value.push(...images.map((file) => ({ file, url: URL.createObjectURL(file) })))
  }

  function removeImage(url) {
    URL.revokeObjectURL(url)
    pendingImages.value = pendingImages.value.filter((image) => image.url !== url)
  }

  function clearImages() {
    pendingImages.value.forEach(({ url }) => URL.revokeObjectURL(url))
    pendingImages.value = []
  }

  function imageFormData() {
    const data = new FormData()
    pendingImages.value.forEach(({ file }) => data.append('files', file))
    return data
  }

  onBeforeUnmount(clearImages)

  return { pendingImages, addImages, removeImage, clearImages, imageFormData }
}
