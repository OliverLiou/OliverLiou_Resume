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
      // Icons referenced dynamically from data/utils files are not covered by static scan
      icons: [
        'mdi:roman-numeral-1',
        'mdi:roman-numeral-2',
        'mdi:roman-numeral-3',
        // Hero summaryPoints, Contact links & shared UI
        'lucide:layers',
        'lucide:workflow',
        'lucide:sparkles',
        'lucide:circle-check',
        'lucide:calendar-range',
        'lucide:graduation-cap',
        'lucide:arrow-right',
        'lucide:arrow-up-right',
        'lucide:arrow-down',
        'lucide:mail',
        'lucide:github',
        'lucide:linkedin',
        'lucide:copy',
        'lucide:check',
        'lucide:circle-alert',
        // Tech stack badges (techIcons.ts)
        'logos:dotnet',
        'logos:nuxt-icon',
        'logos:vue',
        'logos:typescript-icon',
        'logos:pinia',
        'logos:c-sharp',
        'logos:mysql-icon',
        'devicon:microsoftsqlserver',
        'devicon:oracle',
        'devicon:azuredevops',
        'vscode-icons:file-type-excel',
        'vscode-icons:file-type-pdf2',
        'mdi:microsoft-windows',
        'mdi:microsoft-office',
        'lucide:database',
        'lucide:zap',
        'lucide:clock',
        'lucide:shield-check',
        'lucide:key-round',
        'lucide:table-2',
        'lucide:printer',
        'lucide:code-2',
        'simple-icons:githubcopilot',
        'vscode-icons:file-type-gemini',
        'logos:claude-icon',
        // AI workflow loop connectors & habit ledger (habit icons come from data)
        'lucide:arrow-left-right',
        'lucide:arrow-up-down',
        'lucide:clipboard-check',
        'lucide:search-code',
        'lucide:book-marked',
        // Project relation badge
        'lucide:git-branch',
      ],
    },
  },
  // Light mode is the design baseline; users can still switch manually
  colorMode: {
    preference: 'light',
    fallback: 'light',
  },
  // Latin-only webfonts; CJK falls back to system fonts (see --font-sans in main.css)
  fonts: {
    processCSSVariables: true,
    defaults: {
      subsets: ['latin'],
      styles: ['normal'],
    },
    families: [
      { name: 'IBM Plex Sans', provider: 'google', weights: [400, 500, 600] },
      { name: 'IBM Plex Mono', provider: 'google', weights: [500] },
    ],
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