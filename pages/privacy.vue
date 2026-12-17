<template>
  <InfoDocument page-title="حریم خصوصی" icon="i-heroicons-shield-check" :documents="documents" :loading="loading" empty-title="سیاست حریم خصوصی یافت نشد" />
</template>

<script setup>
import { htmlToText } from '~/utils/storefrontGoods.js'

const { documents, loading } = useInfoDocuments(
  (api) => api.getTermsByType('PRIVACY_POLICY'),
  (terms) =>
    terms
      ? [{
          key: terms.id,
          title: terms.title,
          content: htmlToText(terms.content),
          meta: formatInfoDate(terms.publishedAt || terms.updatedAt),
        }]
      : []
)

useHead({ title: 'حریم خصوصی | داروخانه آنلاین' })
</script>
