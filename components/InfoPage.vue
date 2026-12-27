<template>
  <UContainer>
    <div dir="rtl" class="mx-auto my-8 max-w-5xl rounded-3xl border border-brand-200 bg-brand-50 p-3 sm:my-14 sm:p-6 dark:border-brand-900 dark:bg-brand-900/20">
      <header class="mb-6 rounded-3xl border border-brand-300 bg-gradient-to-b from-brand-100 to-brand-300 p-6 sm:mb-8 sm:p-10 dark:border-brand-800 dark:from-brand-900 dark:to-brand-800">
        <NuxtLink to="/" class="inline-flex items-center gap-2 text-sm font-medium text-brand-900 hover:underline dark:text-brand-100">
          <UIcon name="i-heroicons-home" aria-hidden="true" class="size-4" />
          صفحه اصلی
        </NuxtLink>
        <div class="mt-5 flex items-center gap-4">
          <span class="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-600 text-white sm:size-14">
            <UIcon :name="icon" aria-hidden="true" class="size-6" />
          </span>
          <h1 class="text-2xl font-black text-gray-950 sm:text-4xl dark:text-white">{{ title }}</h1>
        </div>
      </header>
      <slot />
    </div>
  </UContainer>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  icon: { type: String, required: true },
})
</script>
