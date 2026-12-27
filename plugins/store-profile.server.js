export default defineNuxtPlugin(async () => {
  await useStoreProfile().load()
})
