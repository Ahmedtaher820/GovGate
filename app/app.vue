<!-- app.vue -->
<script setup lang="ts">
const { locale, locales } = useI18n();

// Find current locale configuration reactively
const currentLocaleObj = computed(() => {
  return (locales.value as Array<any>).find((l) => l.code === locale.value);
});

// Update <html> head attributes whenever locale changes dynamically
useHead({
  htmlAttrs: {
    lang: () => locale.value,
    dir: () => currentLocaleObj.value?.dir || 'ltr',
  },
});
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>