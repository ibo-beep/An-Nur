<script setup lang="ts">
import { munajatContent, ziyarat_ameenallahContent } from '#imports'
import { ArrowUp } from 'lucide-vue-next'

const route = useRoute()

// Mapping der Inhalte
const allDuas: Record<string, any> = {
  'ahad': { name: 'Dua Ahad', data: ahadContent },
  'iftitah': { name: 'Dua Iftitah', data: iftitahContent },
  'abu_hamza': { name: 'Dua Abu Hamza Al Thumali', data: abu_hamzaContent },
  'an_taj´ala': { name: 'Dua An Taj`ala', data: an_tajalaContent },
  'ashura': { name: 'Ziyarat Ashura', data: ashuraContent },
  'jawshan': { name: 'Dua Jawshan al Kabeer', data: jawshanContent },
  'kumail': { name: 'Dua Kumail', data: kumailContent },
  'tawassul': { name: 'Dua Tawassul', data: tawassulContent },
  'warith': { name: 'Ziyarat Warith', data: warithContent },
  'ya_dhal': { name: 'Dua Ya Dhal', data: ya_dhalContent },
  'hadha_shahr': { name: 'Dua Hadha Shahr Ramadan', data: hadha_shahrContent },
  'ziyarat_ale': { name: 'Ziyarat Aal e Yaseen', data: ziyarat_aleContent },
  'ziyarat_hussain': { name: 'Ziyarat Imam al Hussain an Qadr', data: ziyarat_hussainContent },
  'ziyarat_ali': { name: 'Ziyarat Imam Ali an 21. Ramadan', data: ziyarat_aliContent },
  'allahumma': { name: 'Dua Allahumma inni amsaytu', data: allahummaContent },
  'dua_sajjad': { name: 'Dua Imam Al Sajjad as.', data: dua_sajjadContent },
  'al_ankabut': { name: 'Sure Al-Ankabut', data: al_ankabutContent },
  'al_room': { name: 'Sure Al-Rum', data: al_roomContent },
  'ad_dukhan': { name: 'Sure Ad-Dukhan', data: ad_dukhanContent },
  'qadr': { name: 'Sure Al-Qadr', data: qadrContent },
  'bittgebet_koran': { name: 'Das Bittgebet des Quran', data: bittgebet_koranContent },
  'ali_al_akbar': { name: 'Ziyarat Ali Al Akbar', data: ali_al_akbarContent },
  'shohadaa': { name: 'Ziyarat Shohadaa Karbala', data: shohadaaContent },
  'abal_fadl': { name: 'Ziyarat Abu al Fadl al Abbas', data: abal_fadlContent },
  'munajat_taibeen': { name: 'Munajat al-Taibeen', data: munajatContent },
  'ziyarat_ameenallah': { name: 'Ziyarat Ameenallah', data: ziyarat_ameenallahContent },
  // Monat Rajab
  'rajab_arjuhu': { name: 'Tägliches Dua im Rajab: Yā man arjūhu', data: rajab_arjuhuContent },
  'rajab_khaba': { name: 'Tägliches Dua im Rajab: Khāba l-wāfidūn', data: rajab_khabaContent },
  'rajab_hawaij': { name: 'Tägliches Dua im Rajab: Yā man yamliku ḥawāʾij', data: rajab_hawaijContent },
  'rajab_dhikr': { name: 'Dhikr und Istighfār im Rajab', data: rajab_dhikrContent },
  'rajab_nacht': { name: 'Gebet jeder Nacht im Rajab', data: rajab_nachtContent },
  'rajab_nisf': { name: 'Dua am 15. Rajab', data: rajab_nisfContent },
  'rajab_mabath': { name: 'Dua am Tag der Mabʿath', data: rajab_mabathContent },
}

const slug = computed(() => String(route.params.slug))

// Unbekannte Adresse: echte 404-Seite statt eines falschen Duas
if (!allDuas[slug.value]) {
  throw createError({ statusCode: 404, statusMessage: 'Dua nicht gefunden', fatal: true })
}
watch(slug, (s) => {
  if (!allDuas[s]) showError({ statusCode: 404, statusMessage: 'Dua nicht gefunden' })
})

const activeDua = computed(() => allDuas[slug.value])
const entry = computed(() => duaIndex.find(d => d.id === slug.value))
const title = computed(() => entry.value?.name ?? activeDua.value?.name ?? 'Dua')
const groupLabel = computed(() => entry.value?.group ?? 'Duas')

const description = computed(() => {
  const base = `${title.value} auf Arabisch, Deutsch, Englisch und in Umschrift lesen und mitbeten.`
  const intro = entry.value?.intro
  if (!intro) return base
  const firstSentence = intro.split(/(?<=\.)\s/)[0] ?? ''
  const text = `${firstSentence} ${base}`
  return text.length > 160 ? base : text
})

useSeoMeta({
  title: () => `${title.value} – Arabisch, Deutsch & Umschrift`,
  description: () => description.value,
  ogTitle: () => `${title.value} | An-Nur`,
  ogDescription: () => description.value,
  ogType: 'article'
})

type Lang = 'العربية' | 'Deutsch' | 'English' | 'Transliteration'
const languages: { key: Lang; label: string }[] = [
  { key: 'العربية', label: 'عربي' },
  { key: 'Deutsch', label: 'Deutsch' },
  { key: 'English', label: 'English' },
  { key: 'Transliteration', label: 'Umschrift' }
]
const activeLang = ref<Lang>('العربية')

// Alle Sprachen werden gleich im HTML ausgeliefert (inaktive nur versteckt),
// damit Suchmaschinen auch Deutsch, Englisch und die Umschrift finden.
const linesByLang = computed<Record<Lang, string[]>>(() => {
  const out = {} as Record<Lang, string[]>
  for (const { key } of languages) {
    const raw: string = activeDua.value?.data?.[key] || ''
    out[key] = raw.split('\n').filter((line: string) => line.trim() !== '')
  }
  return out
})

// Nur Sprachen mit Text bekommen einen Tab (z. B. Texte, die es nur auf Arabisch gibt)
const availableLanguages = computed(() => languages.filter(l => linesByLang.value[l.key].length > 0))
watchEffect(() => {
  const keys = availableLanguages.value.map(l => l.key)
  if (keys.length && !keys.includes(activeLang.value)) activeLang.value = keys[0]!
})

// Rajab-Texte führen zurück zur Rajab-Übersicht
const backLink = computed(() => (entry.value?.group === 'Rajab'
  ? { to: '/rajab', label: '‹ Alle Rajab-Amal' }
  : { to: '/', label: '‹ Alle Texte' }))

// Schriftgröße (Stufe 0 = Standard)
const sizeStep = ref(0)
const changeSize = (d: number) => { sizeStep.value = Math.max(-2, Math.min(4, sizeStep.value + d)) }
const styleFor = (key: Lang) => {
  const ar = key === 'العربية'
  return { fontSize: `${(ar ? 32 : 19) + sizeStep.value * (ar ? 3 : 2)}px` }
}
const htmlLang = (key: Lang) => (key === 'العربية' ? 'ar' : key === 'Deutsch' ? 'de' : 'en')

// Strukturierte Daten für Google
const siteUrl = 'https://www.annur-duas.com'
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: () => JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CreativeWork',
          name: title.value,
          ...(entry.value?.ar ? { alternateName: entry.value.ar } : {}),
          description: entry.value?.intro ?? `${title.value} auf Arabisch, Deutsch, Englisch und in Umschrift.`,
          inLanguage: ['ar', 'de', 'en'],
          url: `${siteUrl}/${slug.value}`,
          isPartOf: { '@type': 'WebSite', name: 'An-Nur', url: siteUrl }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'An-Nur', item: siteUrl },
            { '@type': 'ListItem', position: 2, name: title.value, item: `${siteUrl}/${slug.value}` }
          ]
        }
      ]
    })
  }]
})

const showScrollButton = ref(false)
const onScroll = () => { showScrollButton.value = window.scrollY > 300 }
const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <article class="mx-auto flex max-w-3xl flex-col gap-3 px-4 pt-8 pb-16">
    <NuxtLink :to="backLink.to" class="self-start text-sm font-semibold text-link hover:underline">{{ backLink.label }}</NuxtLink>
    <span class="text-xs font-semibold uppercase tracking-wider text-mute">{{ groupLabel }}</span>
    <span v-if="entry?.ar" class="font-arabic text-[26px] text-gold" lang="ar" dir="rtl">{{ entry.ar }}</span>
    <h1 class="font-head text-3xl leading-tight md:text-4xl">{{ title }}</h1>
    <p v-if="entry?.intro" class="max-w-[65ch] whitespace-pre-line text-[15px] leading-relaxed text-mute">{{ entry.intro }}</p>
    <p v-if="entry?.draft" class="max-w-[65ch] rounded-lg border border-line bg-surf px-3 py-2 text-[13px] leading-snug text-mute">
      Den arabischen Text haben wir aus einer gedruckten Sammlung übernommen. Übersetzung und Umschrift sind ein Entwurf von An-Nur und werden noch geprüft.
    </p>

    <!-- Werkzeugleiste bleibt beim Scrollen oben -->
    <div class="sticky top-[60px] md:top-[62px] z-30 mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-line bg-surf p-1.5">
      <div role="tablist" aria-label="Sprache" class="flex flex-wrap gap-0.5">
        <button
          v-for="lang in availableLanguages"
          :key="lang.key"
          type="button"
          role="tab"
          :aria-selected="activeLang === lang.key"
          class="rounded-md px-3 py-1.5 text-[13px] font-semibold transition-colors"
          :class="[
            activeLang === lang.key ? 'bg-gold-soft text-ink' : 'text-mute hover:text-ink',
            lang.key === 'العربية' ? 'font-arabic text-[15px]' : ''
          ]"
          @click="activeLang = lang.key"
        >
          {{ lang.label }}
        </button>
      </div>
      <div class="flex gap-1">
        <button type="button" class="rounded-md border border-line px-2.5 py-1 text-[13px] font-semibold" aria-label="Schrift kleiner" @click="changeSize(-1)">A−</button>
        <button type="button" class="rounded-md border border-line px-2.5 py-1 text-[13px] font-semibold" aria-label="Schrift größer" @click="changeSize(1)">A+</button>
      </div>
    </div>

    <div
      v-for="lang in availableLanguages"
      v-show="activeLang === lang.key"
      :key="lang.key"
      role="tabpanel"
      :aria-label="lang.key"
      :lang="htmlLang(lang.key)"
      class="mt-2 flex flex-col"
    >
      <p
        v-for="(line, index) in linesByLang[lang.key]"
        :key="lang.key + index"
        class="dua-line border-b border-line py-4 text-center"
        :class="lang.key === 'العربية' ? 'font-naskh leading-[2.1]' : 'leading-relaxed'"
        :style="styleFor(lang.key)"
        :dir="lang.key === 'العربية' ? 'rtl' : 'ltr'"
      >
        {{ line }}
      </p>
    </div>

    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="translate-y-10 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="translate-y-10 opacity-0"
    >
      <button
        v-show="showScrollButton"
        type="button"
        aria-label="Nach oben"
        class="fixed bottom-6 right-6 z-50 rounded-full bg-accent p-3.5 text-on-accent shadow-lg transition-transform hover:-translate-y-0.5"
        @click="scrollToTop"
      >
        <ArrowUp class="h-5 w-5" />
      </button>
    </Transition>
  </article>
</template>

<style scoped>
.dua-line {
  /* Hilft dem Browser, Performance zu sparen, indem weit entfernte Elemente ignoriert werden */
  content-visibility: auto;
  contain-intrinsic-size: 60px;
}
</style>
