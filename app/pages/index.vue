<script setup lang="ts">
import type { DuaEntry } from '~/utils/duaIndex'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const isAr = computed(() => locale.value === 'ar')

useHead({
  title: () => t('home.seoTitle'),
  titleTemplate: null,
  script: [{
    type: 'application/ld+json',
    innerHTML: () => JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'An-Nur',
      alternateName: 'النور',
      url: 'https://www.annur-duas.com/',
      inLanguage: ['de', 'ar', 'en'],
      description: t('home.ogDescription')
    })
  }]
})
useSeoMeta({
  description: () => t('home.seoDescription'),
  ogTitle: () => t('home.ogTitle'),
  ogDescription: () => t('home.ogDescription')
})

const router = useRouter()
const searchQuery = ref('')

const hits = computed(() => {
  const q = normalizeSearch(searchQuery.value)
  if (!q) return duaIndex
  return duaIndex.filter(d => normalizeSearch(duaSearchText(d)).includes(q))
})

const groups = computed(() =>
  duaGroups
    .map(g => ({ name: g, items: hits.value.filter(d => d.group === g) }))
    .filter(g => g.items.length > 0)
)

// Links Duas und Suren, rechts Ziyarat und die Rajab-Texte
const leftGroups = computed(() => groups.value.filter(g => g.name === 'Duas' || g.name === 'Suren'))
const rightGroups = computed(() => groups.value.filter(g => g.name === 'Ziyarat' || g.name === 'Rajab'))

// Hinweis-Karte im Monat Rajab (nur im Browser berechnet)
const hijriToday = computed(() => toHijri(new Date()))
const isRajab = computed(() => hijriToday.value.month === 7)

const popular = popularDuaIds
  .map(id => duaIndex.find(d => d.id === id))
  .filter((d): d is DuaEntry => Boolean(d))
const shortName = (d: DuaEntry) => (isAr.value ? duaName(d, 'ar') : duaName(d, locale.value).replace('Dua ', ''))

const openFirstHit = () => {
  const first = hits.value[0]
  if (searchQuery.value.trim() && first) router.push(localePath(`/${first.id}`))
}
</script>

<template>
  <div>
    <!-- Kopfbereich mit Rahmen wie auf einer Handschrift-Titelseite -->
    <section class="hero px-4 pt-12 pb-10 md:pt-16">
      <div class="mx-auto flex max-w-6xl justify-center">
        <div class="frame relative flex w-full max-w-[640px] flex-col items-center gap-4 px-5 py-9 text-center md:px-8">
          <Khatam class="corner -left-[9px] -top-[9px]" />
          <Khatam class="corner -right-[9px] -top-[9px]" />
          <Khatam class="corner -bottom-[9px] -left-[9px]" />
          <Khatam class="corner -bottom-[9px] -right-[9px]" />

          <span class="font-arabic text-[44px] leading-tight text-link md:text-6xl dark:text-gold" lang="ar">النور</span>
          <h1 class="font-head text-3xl leading-tight md:text-[40px]">{{ t('home.heading') }}</h1>
          <p class="max-w-[42ch] text-mute">{{ t('home.sub') }}</p>

          <label
            for="dua-search"
            class="flex w-full max-w-[480px] items-center gap-2 rounded-[10px] border border-line bg-surf py-1.5 ps-4 pe-1.5 transition-colors focus-within:border-gold"
          >
            <span class="sr-only">{{ t('home.searchLabel') }}</span>
            <input
              id="dua-search"
              v-model="searchQuery"
              type="search"
              autocomplete="off"
              :placeholder="t('home.searchPlaceholder')"
              class="min-w-0 flex-1 bg-transparent py-1.5 text-[15px] text-ink outline-none placeholder:text-mute"
              @keyup.enter="openFirstHit"
            >
            <span v-if="searchQuery.trim()" class="whitespace-nowrap pe-2 text-xs tabular-nums text-mute">
              {{ t('home.hits', { n: hits.length }) }}
            </span>
          </label>

          <p class="text-sm text-mute">
            {{ t('home.popular') }}
            <template v-for="(d, i) in popular" :key="d.id">
              <NuxtLink :to="localePath(`/${d.id}`)" class="font-semibold text-link hover:underline">{{ shortName(d) }}</NuxtLink><span v-if="i < popular.length - 1"> · </span>
            </template>
          </p>
        </div>
      </div>
    </section>

    <!-- Erscheint nur im Monat Rajab -->
    <ClientOnly>
      <section v-if="isRajab" class="px-4 pb-10">
        <NuxtLink
          :to="localePath('/rajab')"
          class="mx-auto flex max-w-[640px] items-center gap-4 rounded-xl border border-gold/60 bg-surf p-4 transition-colors hover:border-gold"
        >
          <span class="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-gold-soft text-ink">
            <span class="font-head text-2xl leading-none">{{ hijriToday.day }}</span>
            <span class="text-[11px] font-semibold">{{ t('nav.rajab') }}</span>
          </span>
          <span class="flex min-w-0 flex-1 flex-col">
            <span class="font-semibold">{{ t('home.rajabTitle') }}</span>
            <span class="text-sm text-mute">{{ t('home.rajabSub') }}</span>
          </span>
          <span class="hidden text-sm font-semibold text-link sm:inline dark:text-gold">{{ t('home.rajabCta') }}</span>
        </NuxtLink>
      </section>
    </ClientOnly>

    <!-- Inhaltsverzeichnis wie in einem Gebetbuch -->
    <section class="px-4 pb-16" :aria-label="t('home.allTexts')">
      <div v-if="hits.length === 0" class="mx-auto max-w-6xl py-6 text-mute">
        {{ t('home.noResults', { q: searchQuery }) }}
      </div>

      <div v-else class="mx-auto grid max-w-6xl gap-x-12 gap-y-8 md:grid-cols-2">
        <div v-for="(col, ci) in [leftGroups, rightGroups]" :key="ci" class="flex flex-col gap-8">
          <div v-for="g in col" :key="g.name">
            <h2 class="mb-1.5 flex items-center gap-2 font-head text-xl">
              <Khatam class="h-3.5 w-3.5 text-gold" />{{ t(`groups.${g.name}`) }}
            </h2>
            <NuxtLink
              v-for="d in g.items"
              :key="d.id"
              :to="localePath(`/${d.id}`)"
              class="grid grid-cols-[auto_minmax(12px,1fr)_auto] items-baseline gap-2.5 rounded border-b border-line px-1.5 py-2.5 transition-colors hover:bg-cur"
            >
              <!-- Arabische Ansicht: arabischer Name vorne, lateinischer Name klein dahinter -->
              <template v-if="isAr">
                <span class="text-[17px] font-medium">{{ duaName(d, 'ar') }}</span>
                <span class="-translate-y-1 border-b border-dotted border-mute/50" aria-hidden="true" />
                <span class="text-xs text-mute" lang="de" dir="ltr">{{ d.name }}</span>
              </template>
              <template v-else>
                <span class="text-[15px] font-medium">{{ duaName(d, locale) }}</span>
                <span class="-translate-y-1 border-b border-dotted border-mute/50" aria-hidden="true" />
                <span v-if="d.ar" class="font-arabic text-xl text-link dark:text-gold" lang="ar" dir="rtl">{{ d.ar }}</span>
                <span v-else />
              </template>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  background: radial-gradient(ellipse 60% 100% at 50% -25%, var(--glow), rgba(0, 0, 0, 0) 70%);
}
.frame {
  border: 1px solid rgb(var(--c-gold) / 0.8);
  outline: 1px solid rgb(var(--c-gold) / 0.8);
  outline-offset: 4px;
}
.corner {
  position: absolute;
  width: 16px;
  height: 16px;
  color: rgb(var(--c-gold));
  background: rgb(var(--c-bg));
}
</style>
