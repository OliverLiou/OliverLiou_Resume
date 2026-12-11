import tailwindcss from "@tailwindcss/vite";
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules:['@nuxt/ui', '@nuxt/icon', '@nuxtjs/i18n', '@pinia/nuxt', '@nuxtjs/mdc'],
  css: ['~/assets/css/main.css'],
  // Bundle icons into the client so the static site does not depend on the Iconify API at runtime
  icon: {
    clientBundle: {
      scan: true,
      // Icons referenced from data files are not covered by the scan
      icons: ['mdi:roman-numeral-1', 'mdi:roman-numeral-2', 'mdi:roman-numeral-3'],
    },
  },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  i18n: {
    defaultLocale: 'zh-tw',
    strategy: 'no_prefix',
    locales: [
      { code: 'zh-tw', name: '繁體中文', file: 'zh-tw.json' },
      { code: 'en', name: 'English', file: 'en.json' }
    ]
  },
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    }
  ],
  app: {
    baseURL: process.env.NODE_ENV === 'production' ? '/OliverLiou_Resume/' : '/',
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: '劉亦剛 - 資深工程師 | Oliver Liou - Senior Engineer',
      meta: [
        { name: 'description', content: '擁有多年全端開發經驗，專注於企業級系統開發與維運，熟悉 .NET Core、Vue.js/Nuxt.js 技術棧。With years of full-stack development experience, specializing in enterprise system development and operations.' },
        { name: 'keywords', content: 'Oliver Liou, 劉亦剛, Full Stack Engineer, .NET Core, Vue.js, Nuxt.js, 資深工程師, 全端開發' },
        { name: 'author', content: 'Oliver Liou' },
      ],
      link: [
        { 
          rel: 'icon',
          type: 'image/x-icon',
          href: process.env.NODE_ENV === 'production' ? '/OliverLiou_Resume/favicon.ico' : '/favicon.ico'
        },
      ],
      htmlAttrs: {
        lang: 'zh-TW'
      }
    }
  }
})