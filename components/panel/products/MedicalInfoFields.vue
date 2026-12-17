<template>
  <fieldset class="space-y-4 border-t border-gray-100 pt-4 dark:border-gray-800">
    <legend class="px-2 text-sm font-semibold">اطلاعات دارویی (اختیاری)</legend>
    <div class="grid gap-4 sm:grid-cols-2">
      <UFormField v-for="{ key, title } in MEDICAL_INFO_FIELDS" :key="key" :label="title">
        <UTextarea v-model="info[key]" :rows="3" class="w-full" />
      </UFormField>
      <UFormField label="کد بهداشتی (IRC)">
        <UInput v-model="info.healthCode" :maxlength="50" class="w-full" />
      </UFormField>
    </div>

    <div class="space-y-3">
      <h3 class="text-sm font-semibold">جدول ترکیبات</h3>
      <div
        v-for="(row, index) in info.ingredientAmounts"
        :key="index"
        class="grid gap-3 rounded-lg border border-gray-200 p-3 sm:grid-cols-2 dark:border-gray-800"
      >
        <UFormField label="نام ماده" required>
          <UInput v-model="row.name" :maxlength="160" class="w-full" />
        </UFormField>
        <UFormField label="مقدار در هر وعده" required>
          <UInput v-model="row.amountPerServing" type="number" step="any" min="0.000001" class="w-full" />
        </UFormField>
        <UFormField label="واحد" required>
          <UInput v-model="row.unit" :maxlength="32" class="w-full" />
        </UFormField>
        <UFormField label="درصد نیاز روزانه">
          <UInput v-model="row.dailyValuePercent" type="number" step="any" min="0" class="w-full" />
        </UFormField>
        <UButton type="button" color="error" variant="ghost" icon="i-heroicons-trash" class="justify-self-start" @click="info.ingredientAmounts.splice(index, 1)">
          حذف ماده
        </UButton>
      </div>
      <UButton
        type="button"
        color="neutral"
        variant="outline"
        icon="i-heroicons-plus"
        :disabled="info.ingredientAmounts.length >= 100"
        @click="info.ingredientAmounts.push({ name: '', amountPerServing: '', unit: '', dailyValuePercent: '' })"
      >
        افزودن ماده
      </UButton>
    </div>
  </fieldset>
</template>

<script setup>
import { MEDICAL_INFO_FIELDS } from '@/utils/medicalInfo'

const info = defineModel({ type: Object, required: true })
</script>
