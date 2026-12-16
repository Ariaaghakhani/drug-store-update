<template>
  <div>
    <div class="mx-auto max-w-[100rem] px-4 sm:px-6 lg:px-8">
      <HeroSection />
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
