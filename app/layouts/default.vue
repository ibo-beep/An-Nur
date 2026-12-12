<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()

const todayHijri = computed(() => formatHijri(toHijri(new Date()), locale.value))
// Im Monat Rajab erscheint ein eigener Menüpunkt
const isRajab = computed(() => toHijri(new Date()).month === 7)

const links = computed(() => [
  { to: localePath('/'), label: t('nav.duas') },
  { to: localePath('/calendar'), label: t('nav.calendar') },
  { to: localePath('/laylatulqadr'), label: t('nav.laylatulqadr') }
])

// Sprache und Schreibrichtung (Arabisch: rechts nach links) sowie hreflang-Links für Suchmaschinen
const i18nHead = useLocaleHead({ dir: true, lang: true, seo: true })

// Gemeinsame Angaben für Suchmaschinen und Link-Vorschauen (WhatsApp, Google)
const SITE = 'https://www.annur-duas.com'
const route = useRoute()
const pageUrl = computed(() => SITE + (route.path === '/' ? '/' : route.path))

useHead({
  htmlAttrs: {
    lang: () => i18nHead.value.htmlAttrs?.lang,
    dir: () => i18nHead.value.htmlAttrs?.dir
  },
  titleTemplate: (title?: string) => (title ? `${title} | ${locale.value === 'ar' ? 'النور' : 'An-Nur'}` : t('seo.siteTitle')),
  link: () => [
    { rel: 'canonical', href: pageUrl.value },
    ...(i18nHead.value.link ?? []).filter(l => l.rel !== 'canonical')
  ],
  meta: () => (i18nHead.value.meta ?? []).filter(m => m.property !== 'og:url')
})
useSeoMeta({
  ogSiteName: () => (locale.value === 'ar' ? 'النور' : 'An-Nur'),
  ogUrl: pageUrl,
  ogImage: `${SITE}/og-image.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: () => t('seo.ogAlt'),
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header class="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <NuxtLink :to="localePath('/')" class="flex shrink-0 items-center gap-2.5" :aria-label="t('nav.homeAria')">
          <span class="font-arabic text-[26px] leading-none text-gold" lang="ar">النور</span>
          <span class="hidden font-head text-xl sm:inline" lang="en">An-Nur</span>
        </NuxtLink>

        <div class="flex items-center gap-2 sm:gap-3 md:gap-5">
          <nav :aria-label="t('nav.main')" class="hidden md:flex items-center gap-5 text-sm">
            <NuxtLink
              v-for="l in links"
              :key="l.to"
              :to="l.to"
              class="text-mute transition-colors hover:text-ink"
              exact-active-class="!text-ink font-semibold"
            >
              {{ l.label }}
            </NuxtLink>
            <ClientOnly>
              <NuxtLink v-if="isRajab" :to="localePath('/rajab')" class="font-semibold text-gold transition-colors hover:text-ink" exact-active-class="!text-ink">{{ t('nav.rajab') }}</NuxtLink>
            </ClientOnly>
          </nav>
          <ClientOnly>
            <span class="hidden xl:inline border-s border-line ps-5 text-xs text-mute">{{ todayHijri }}</span>
          </ClientOnly>
          <LangSwitch />
          <LookSwitch />
        </div>
      </div>

      <!-- Menü auf dem Handy -->
      <nav :aria-label="t('nav.mainMobile')" class="flex md:hidden gap-5 overflow-x-auto px-4 pb-2.5 text-sm">
        <NuxtLink
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="whitespace-nowrap text-mute"
          exact-active-class="!text-ink font-semibold"
        >
          {{ l.label }}
        </NuxtLink>
        <ClientOnly>
          <NuxtLink v-if="isRajab" :to="localePath('/rajab')" class="whitespace-nowrap font-semibold text-gold" exact-active-class="!text-ink">{{ t('nav.rajab') }}</NuxtLink>
        </ClientOnly>
      </nav>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="border-t border-line">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm text-mute">
        <div class="flex items-center gap-3">
          <span class="font-arabic text-xl text-gold" lang="ar">النور</span>
          <span>{{ t('footer.tagline') }}</span>
        </div>
        <nav :aria-label="t('footer.legal')" class="flex gap-5">
          <NuxtLink :to="localePath('/impressum')" class="hover:text-ink">{{ t('footer.imprint') }}</NuxtLink>
          <NuxtLink :to="localePath('/datenschutz')" class="hover:text-ink">{{ t('footer.privacy') }}</NuxtLink>
        </nav>
        <span>© 2026 <span lang="en">An-Nur</span></span>
      </div>
    </footer>
  </div>
</template>
