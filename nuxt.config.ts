// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['nuxt-quasar-ui', '@nuxtjs/i18n', '@pinia/nuxt', '@nuxt/eslint'],
  quasar: {
    iconSet: 'fontawesome-v7',
    extras: { fontIcons: ['fontawesome-v7'] }
  },
  i18n: {
    locales: [
      { code: 'zh-TW', language: 'zh-TW', name: '繁體中文', file: 'zh-TW.json' },
      { code: 'en-US', language: 'en-US', name: 'English', file: 'en-US.json' }
    ],
    defaultLocale: 'zh-TW'
  },
  pinia: {
    storesDirs: ['./app/store/**']
  }
})
