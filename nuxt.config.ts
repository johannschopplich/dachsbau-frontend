export default defineNuxtConfig({
  modules: ['@unocss/nuxt', '@vueuse/nuxt', 'nuxt-kirby'],

  compatibilityDate: '2026-11-01',

  future: {
    compatibilityVersion: 5,
  },

  runtimeConfig: {
    public: {
      siteUrl: 'https://dachsbau-tautenhain.de',
    },
  },

  kirby: {
    auth: 'bearer',
  },

  experimental: {
    early404: false,
    staticRoutes: true,
  },
})
