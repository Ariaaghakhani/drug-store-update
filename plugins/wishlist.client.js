export default defineNuxtPlugin((app) => {
  app.hook('app:mounted', () => app.runWithContext(() => {
    const { loggedIn, load, merge } = useGuestWishlist()
    const { wishlistEnabled } = useStoreProfile()
    load()
    watch([loggedIn, wishlistEnabled], ([signedIn, enabled]) => {
      if (signedIn && enabled) void merge()
    }, { immediate: true })
  }))
})
