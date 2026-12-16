<template>
  <div class="space-y-2">
    <p class="text-xs font-medium text-gray-700 dark:text-gray-300">تصاویر محصول</p>
    <p v-if="modelValue.length > 1" class="text-xs text-gray-500 dark:text-gray-400">
      عکس اصلی اولین تصویر در صفحهٔ محصول است.
    </p>

    <div class="grid grid-cols-3 sm:grid-cols-4 gap-3">
      <div
        v-for="(item, index) in modelValue"
        :key="index"
        class="group relative aspect-square rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
      >
        <img :src="item.previewUrl || item.url" alt="" class="w-full h-full object-cover" />
        <button
          type="button"
          class="absolute inset-x-1 bottom-1 flex min-h-7 items-center justify-center gap-1 rounded-md bg-white/95 px-1 text-[10px] font-medium text-gray-700 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-500 sm:text-xs dark:bg-gray-900/95 dark:text-gray-200 dark:hover:bg-gray-800"
          :class="index === primaryIndex ? 'text-brand-700 ring-1 ring-brand-500 dark:text-brand-300' : ''"
          :aria-label="`عکس اصلی، تصویر ${index + 1}`"
          :aria-pressed="index === primaryIndex"
          @click="selectPrimary(index)"
        >
          <UIcon :name="index === primaryIndex ? 'i-heroicons-star-solid' : 'i-heroicons-star'" class="size-3.5 shrink-0" />
          {{ index === primaryIndex ? 'عکس اصلی' : 'انتخاب به‌عنوان اصلی' }}
        </button>
        <button
          type="button"
          class="absolute top-1 end-1 w-6 h-6 rounded-full bg-white/90 dark:bg-gray-900/90 border border-gray-200 dark:border-gray-700 flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:border-error"
          :aria-label="`حذف تصویر ${index + 1}`"
          @click="removeAt(index)"
        >
          <UIcon name="i-heroicons-x-mark" class="w-4 h-4 text-error" />
        </button>
      </div>

      <button
        type="button"
        class="aspect-square rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex flex-col items-center justify-center gap-1 text-gray-400 dark:text-gray-500 hover:border-brand-500 hover:text-brand-500 dark:hover:border-brand-400 dark:hover:text-brand-400 transition-colors"
        @click="fileInput?.click()"
      >
        <UIcon name="i-heroicons-arrow-up-tray" class="w-5 h-5" />
        <span class="text-[11px] font-medium">افزودن تصویر</span>
      </button>

      <input
        ref="fileInput"
        type="file"
        accept="image/*"
        multiple
        class="hidden"
        @change="onFilesChange"
      />
    </div>
  </div>
</template>

<script setup>
import { primaryProductImageIndex } from '@/utils/productImages'

// modelValue items: { file: File, previewUrl: string } for a pending local pick,
// or { id, url } for an existing attachment. Either can be marked isPrimary.
const props = defineProps({ modelValue: { type: Array, required: true } })
const emit = defineEmits(['update:modelValue'])

const fileInput = ref(null)
const primaryIndex = computed(() => primaryProductImageIndex(props.modelValue))

function selectPrimary(index) {
  emit('update:modelValue', props.modelValue.map((item, i) => ({ ...item, isPrimary: i === index })))
}

const onFilesChange = (event) => {
  const input = event.target
  const files = Array.from(input.files ?? []).filter((f) => f.type.startsWith('image/'))
  if (files.length) {
    const items = files.map((file) => ({ file, previewUrl: URL.createObjectURL(file) }))
    emit('update:modelValue', [...props.modelValue, ...items])
  }
  input.value = ''
}

const removeAt = (index) => {
  const item = props.modelValue[index]
  if (item?.previewUrl) URL.revokeObjectURL(item.previewUrl)
  emit('update:modelValue', props.modelValue.filter((_, i) => i !== index))
}
</script>
