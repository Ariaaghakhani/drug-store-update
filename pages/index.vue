<template>
  <div>
    <!-- Hero Section - Full Width Background -->
    <div
      class="bg-gradient-to-b from-brand-50 to-white dark:from-brand-500 dark:to-gray-900"
    >
      <UContainer>
        <HeroSection />
      </UContainer>
    </div>

    <!-- Hides itself while BACK keeps categories behind login -->
    <UContainer>
      <CategoriesCarousel />
    </UContainer>

    <UContainer>
      <BrandsStrip />
    </UContainer>

    <!-- Product sections from GET api/storefront/home -->
    <UContainer>
      <HomeSections />
    </UContainer>

    <!-- Chatbot Widget - Fixed Position -->
    <ChatbotWidget />
  </div>
</template>
