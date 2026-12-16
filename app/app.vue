<template>
  <UApp :toaster="{ position: 'bottom-center' }">
    <a
      href="#main"
      class="sr-only rounded-sm bg-inverted px-4 py-2 text-sm font-medium text-inverted focus:not-sr-only focus:fixed focus:start-4 focus:top-2.5 focus:z-[60]"
    >
      {{ t('a11y.skipToContent') }}
    </a>

    <AppHeader />

    <UMain id="main" tabindex="-1" class="focus:outline-none">
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>

    <AppFooter />
  </UApp>
</template>

<script setup lang="ts">
// Nuxt UI built-in strings follow @nuxtjs/i18n automatically (ui-i18n plugin)
const { t, locale } = useI18n()

// Keep <html lang> in sync with the active locale (screen readers, hyphenation, :lang() line-height)
useHead({
  htmlAttrs: {
    lang: () => (locale.value === 'en' ? 'en' : 'zh-TW'),
  },
})
</script>
