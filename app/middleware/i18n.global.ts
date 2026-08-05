// middleware/i18n.global.ts
export default defineNuxtRouteMiddleware((to, from) => {
  const nuxtApp = useNuxtApp();
  const i18n = nuxtApp.$i18n;

  if (!i18n) return;

  const currentLocale = i18n.locale.value;
  const isRtl = currentLocale === "ar";

  // Dynamically update document head attributes for SEO & CSS styling
  useHead({
    htmlAttrs: {
      lang: currentLocale,
      dir: isRtl ? "rtl" : "ltr",
    },
  });
});