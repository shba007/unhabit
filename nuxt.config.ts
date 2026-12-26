// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils/module',
    '@nuxtjs/color-mode',
    '@nuxtjs/seo',
    '@nuxtjs/tailwindcss',
    '@pinia/colada-nuxt',
    '@pinia/nuxt',
    '@vite-pwa/nuxt',
    '@vueuse/nuxt',
    'nuxt-auth-utils',
  ],
  nitro: {
    compressPublicAssets: true,
  },
  routeRules: {
    '/': { ssr: true },
    '/_ipx/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/images/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/fonts/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
  },
  runtimeConfig: {
    public: {
      meta: {
        version: '',
        buildTime: '',
      },
      siteUrl: '',
      scripts: {
        googleAnalytics: {
          id: '',
        },
      },
    },
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
    },
  },
  icon: {
    componentName: 'NuxtIcon',
    provider: 'none',
    mode: 'svg',
    customCollections: [
      {
        prefix: 'local',
        dir: './app/assets/icons',
      },
    ],
    clientBundle: {
      scan: true,
    },
  },
  scripts: {
    registry: {
      googleAnalytics: {
        trigger: 'onNuxtReady',
      },
    },
  },
  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    classSuffix: '',
  },
  site: {
    name: 'UnHabit',
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://unhabit.shirsendu-bairagi.dev',
  },
  sitemap: {
    autoLastmod: true,
    sources: ['/api/__sitemap__/urls'],
  },
  robots: {
    disallow: [],
  },
  pwa: {
    strategies: 'buildSW',
    injectRegister: 'auto',
    registerType: 'autoUpdate',
    includeManifestIcons: false,
    manifest: {
      name: 'UnHabit',
      short_name: 'UnHabit',
      description: 'A minimalistic habit tracker application to track and manage your daily habits with ease',
      theme_color: '#00A5E9',
      background_color: '#00A5E9',
      orientation: 'portrait',
      icons: [
        { src: '/pwa/icon-48.png', sizes: '48x48', type: 'image/png', purpose: 'any' },
        { src: '/pwa/icon-72.png', sizes: '72x72', type: 'image/png', purpose: 'any' },
        { src: '/pwa/icon-96.png', sizes: '96x96', type: 'image/png', purpose: 'any' },
        { src: '/pwa/icon-128.png', sizes: '128x128', type: 'image/png', purpose: 'any' },
        { src: '/pwa/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: '/pwa/icon-384.png', sizes: '384x384', type: 'image/png', purpose: 'any' },
        { src: '/pwa/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: '/pwa/icon-maskable-48.png', sizes: '48x48', type: 'image/png', purpose: 'maskable' },
        { src: '/pwa/icon-maskable-72.png', sizes: '72x72', type: 'image/png', purpose: 'maskable' },
        { src: '/pwa/icon-maskable-96.png', sizes: '96x96', type: 'image/png', purpose: 'maskable' },
        { src: '/pwa/icon-maskable-128.png', sizes: '128x128', type: 'image/png', purpose: 'maskable' },
        { src: '/pwa/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
        { src: '/pwa/icon-maskable-384.png', sizes: '384x384', type: 'image/png', purpose: 'maskable' },
        { src: '/pwa/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
      screenshots: [
        {
          src: '/pwa/screenshot-desktop-1.webp',
          sizes: '1024x576',
          type: 'image/webp',
          form_factor: 'wide',
          label: 'Desktop View',
        },
        {
          src: '/pwa/screenshot-mobile-1.webp',
          sizes: '576x1024',
          type: 'image/webp',
          form_factor: 'narrow',
          label: 'Mobile View',
        },
      ],
    },
    buildSW: {
      swSrc: 'public/services/sw-main.ts',
      swDest: 'sw-main.js',
      globPatterns: ['**/*.{js,json,css,html,txt,svg,png,ico,webp,woff,woff2,ttf,eot,otf,wasm}'],
      globIgnores: ['manifest**.webmanifest'],
      maximumFileSizeToCacheInBytes: 5242880,
    },
    devOptions: {
      type: 'module',
      enabled: false,
      suppressWarnings: false,
    },
  },
})
