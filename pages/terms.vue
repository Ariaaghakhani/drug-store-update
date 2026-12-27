<template>
  <InfoDocument page-title="شرایط استفاده" :documents="documents" :loading="loading" empty-title="قوانین و مقررات یافت نشد" />
</template>

<script setup>
import { htmlToText } from '~/utils/storefrontGoods.js'

const { documents, loading } = useInfoDocuments(
  (api) => api.getTermsByType('TERMS_OF_USE'),
  (terms) =>
    terms
      ? [{
          key: terms.id,
          title: terms.title,
          content: htmlToText(terms.content),
          meta: [terms.version && `نسخه ${terms.version}`, formatInfoDate(terms.publishedAt || terms.updatedAt)]
            .filter(Boolean)
            .join(' · '),
        }]
      : []
)

useHead({ title: 'قوانین و مقررات | داروخانه آنلاین' })
</script>
