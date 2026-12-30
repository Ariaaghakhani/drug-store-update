<template>
  <InfoPage title="دسترسی‌پذیری" icon="i-heroicons-user-circle">
    <div class="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 text-sm text-gray-700 shadow-sm sm:p-8 sm:text-base dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
      <!-- Intro -->
      <p class="leading-8">
        تلاش می‌کنیم استفاده از فروشگاه برای همه آسان‌تر باشد. اگر برای خواندن محتوا، کار با صفحه‌کلید یا صفحه‌خوان، یا تکمیل فرم‌ها با مشکلی روبه‌رو شدید، می‌توانید آن را با ما در میان بگذارید.
      </p>

      <!-- Report a problem -->
      <section
        aria-labelledby="report-heading"
        class="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-gray-900"
      >
        <h2
          id="report-heading"
          class="mb-2 flex items-center gap-2.5 text-base font-bold text-gray-900 sm:text-lg dark:text-white"
        >
          <span class="size-1.5 rounded-full bg-brand-600 dark:bg-brand-400" aria-hidden="true" />
          گزارش مشکل یا درخواست کمک
        </h2>
        <p class="leading-8">
          از طریق
          <NuxtLink
            to="/contact"
            class="font-medium text-brand-800 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:text-brand-300"
          >صفحهٔ تماس با ما</NuxtLink>
          پیام بفرستید. در صورت امکان، نشانی صفحه و توضیح کوتاهی از مشکل را بنویسید تا بتوانیم آن را بررسی کنیم.
        </p>
        <NuxtLink
          to="/contact"
          class="mt-4 inline-flex items-center rounded-full bg-brand-800 px-5 py-2 text-sm font-medium text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dark:bg-brand-300 dark:text-gray-900 dark:hover:bg-brand-200"
        >
          تماس با ما
        </NuxtLink>
      </section>

      <!-- Alternative formats -->
      <aside
        aria-labelledby="format-heading"
        class="rounded-2xl border-s-4 border-brand-600 bg-brand-50 p-5 sm:p-6 dark:border-brand-400 dark:bg-brand-900/40"
      >
        <h2 id="format-heading" class="mb-1 text-base font-bold text-gray-900 sm:text-lg dark:text-white">
          نیاز به قالب دیگر؟
        </h2>
        <p class="leading-8">
          اگر برای دسترسی به محتوای خاصی به قالب دیگری نیاز دارید، می‌توانید از همین راه درخواست‌تان را ارسال کنید.
        </p>
      </aside>
    </div>
  </InfoPage>
</template>

<script setup>
useHead({ title: 'دسترسی‌پذیری | داروخانه آنلاین' })
</script>
