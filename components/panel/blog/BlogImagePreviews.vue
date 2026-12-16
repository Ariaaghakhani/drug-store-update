<template>
  <div v-if="images.length" class="@container mt-4">
    <ul class="grid grid-cols-2 gap-3 @[24rem]:grid-cols-3 @[36rem]:grid-cols-4">
      <li
        v-for="{ file, url } in images"
        :key="url"
        class="flex min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700"
      >
        <div class="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-gray-50 dark:bg-gray-800/60">
          <img :src="url" :alt="file.name" class="absolute inset-0 h-full w-full object-contain p-2">
        </div>
        <div class="flex flex-1 flex-col items-center gap-1 border-t border-gray-200 p-2 text-center dark:border-gray-700">
          <span dir="auto" :title="file.name" class="line-clamp-3 h-12 w-full wrap-anywhere text-xs/4 text-gray-700 dark:text-gray-200">{{ file.name }}</span>
          <UButton
            color="error"
            variant="ghost"
            size="xs"
            icon="i-heroicons-trash"
            class="mt-auto"
            :disabled="disabled"
            :aria-label="'حذف ' + file.name"
            @click="$emit('remove', url)"
          >
            حذف
          </UButton>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({
  images: { type: Array, required: true },
  disabled: { type: Boolean, default: false },
})
defineEmits(['remove'])
</script>
