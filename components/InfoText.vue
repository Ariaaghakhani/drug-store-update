<template>
  <div v-if="paragraphs.length" dir="auto" class="space-y-4 text-sm leading-8 text-gray-700 sm:text-base dark:text-gray-300">
    <p v-for="(paragraph, index) in paragraphs" :key="index" class="whitespace-pre-line [overflow-wrap:anywhere]">{{ paragraph }}</p>
  </div>
</template>

<script setup>
import { htmlToText } from '@/utils/storefrontGoods'
const props = defineProps({
  text: { type: String, default: '' },
})

const paragraphs = computed(() => htmlToText(props.text).split(/\r?\n(?:[^\S\r\n]*\r?\n)+/).filter(Boolean))
</script>