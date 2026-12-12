// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title:'Duas auf Arabisch, Deutsch und in Umschrift',
      titleTemplate: '%s | An-Nur',
      link: [
        // Browser-Tab: Stern (A); Homescreen/App: ن im Stern (C)
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' }
      ],
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#f4f3ee', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#0d1424', media: '(prefers-color-scheme: dark)' }
      ]
    }
  },
  css: ['~/assets/css/main.css'],
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/color-mode', '@nuxtjs/i18n'],
  // Sprachen: Deutsch ohne Präfix, Arabisch unter /ar, Englisch unter /en.
  // Wer die Startseite zum ersten Mal öffnet, landet in der Sprache seines Geräts.
  i18n: {
    baseUrl: 'https://www.annur-duas.com',
    defaultLocale: 'de',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'de', language: 'de-DE', name: 'Deutsch', dir: 'ltr', file: 'de.json' },
      { code: 'ar', language: 'ar', name: 'العربية', dir: 'rtl', file: 'ar.json' },
      { code: 'en', language: 'en', name: 'English', dir: 'ltr', file: 'en.json' }
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'annur_lang',
      redirectOn: 'root',
      alwaysRedirect: false,
      fallbackLocale: 'de'
    }
  },
  // Design-Umschalter: "light" = Tag (Lapis & Gold), "dark" = Nacht (Nacht & Licht), "system" = Auto
  colorMode: {
    preference: 'system',
    fallback: 'light',
    classSuffix: '',
    storageKey: 'annur-look'
  },
  srcDir: 'app/',
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
