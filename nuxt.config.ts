export default defineNuxtConfig({
  // 1. Global App & Head Configuration (SEO & Logos)
  app: {
    head: {
      titleTemplate: "%s - GovGate",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Book your next destination with GovGate. Find the best travel deals, accommodation, and curated trips.",
        },
        // Open Graph / Facebook SEO
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "GovGate" },
        { property: "og:title", content: "GovGate - Travel & Accommodation" },
        {
          property: "og:description",
          content:
            "Book your next destination with GovGate. Find the best travel deals, accommodation, and curated trips.",
        },
        { property: "og:image", content: "/auth-logo.png" },

        // Twitter SEO Card
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "GovGate" },
        {
          name: "twitter:description",
          content: "Book your next destination with GovGate.",
        },
        { name: "twitter:image", content: "/auth-logo.png" },
      ],
      link: [
        // App Logo / Favicons
        { rel: "icon", type: "image/png", href: "/logo.svg" },
        { rel: "apple-touch-icon", href: "/logo.svg" },
      ],
    },
  },

  modules: [
    "@nuxt/image",
    "@nuxt/icon",
    "@nuxtjs/google-fonts",
    "@nuxtjs/i18n",
    "@nuxtjs/tailwindcss",
  ],

  css: ["~/assets/css/main.css"],

  i18n: {
    locales: [
      {
        code: "en",
        iso: "en-US",
        name: "English",
        dir: "ltr",
        file: "en.json",
      },
      {
        code: "ar",
        iso: "ar-EG",
        name: "العربية",
        dir: "rtl",
        file: "ar.json",
      },
    ],
    lazy: true,
    defaultLocale: "en",
    strategy: "no_prefix",
    langDir: "locales", // <-- FIXED: Matched to your project structure
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "root",
    },
  },

  runtimeConfig: {
    public: {
      apiBase: import.meta.env.VITE_API_BASE_URL || "https://govgates.com/api",
      apiBaseUrl:
        import.meta.env.VITE_API_BASE_URL || "https://govgates.com/api",
      VITE_API_BASE_URL_AUTH:
        import.meta.env.VITE_API_BASE_URL_AUTH || "https://govgates.com/api/v1",
      siteName: "GovGate",
      siteLogo: "/auth-logo.png",
    },
  },

  shadcn: {
    prefix: "",
    componentDir: "@/components/ui",
  },
});
