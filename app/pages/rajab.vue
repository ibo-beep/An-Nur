<script setup lang="ts">
import type { DuaEntry } from '~/utils/duaIndex'

const { t, tm, rt, locale } = useI18n()
const localePath = useLocalePath()
const isAr = computed(() => locale.value === 'ar')

useSeoMeta({
  title: () => t('rajab.seoTitle'),
  description: () => t('rajab.seoDescription'),
  ogTitle: () => t('rajab.ogTitle')
})

const dua = (id: string) => duaIndex.find(d => d.id === id) as DuaEntry

interface Station {
  key: string
  /** Schlüssel der Texte in den Übersetzungsdateien (rajab.stations.<i18n>) */
  i18n: string
  /** Hijri-Tag im Rajab; null = wird gesondert berechnet (erster Donnerstag) */
  day: number | null
  /** true = die Handlungen beginnen am Abend davor */
  night?: boolean
  links?: string[]
}

const stations: Station[] = [
  { key: 'raghaib', i18n: 'raghaib', day: null, night: true },
  { key: 'bid', i18n: 'bid', day: 13, night: true },
  { key: 'ali', i18n: 'ali', day: 13 },
  { key: 'nisf-nacht', i18n: 'nisfNight', day: 15, night: true },
  { key: 'nisf', i18n: 'nisf', day: 15, links: ['rajab_nisf'] },
  { key: 'mabath-nacht', i18n: 'mabathNight', day: 27, night: true },
  { key: 'mabath', i18n: 'mabath', day: 27, links: ['rajab_mabath'] }
]

const stationTitle = (s: Station) => t(`rajab.stations.${s.i18n}.title`)
const stationItems = (s: Station) => (tm(`rajab.stations.${s.i18n}.items`) as unknown[]).map(i => rt(i as never))

const dailyLinks = ['rajab_arjuhu', 'rajab_khaba', 'rajab_hawaij', 'rajab_dhikr', 'rajab_nacht'].map(dua)

// Daten für das aktuelle bzw. nächste Rajab (Anzeige nur im Browser, damit Server und Browser nicht abweichen)
const today = new Date()
const todayHijri = toHijri(today)
const isRajab = todayHijri.month === 7

function firstThursdayOfRajab(): Date | null {
  const first = nextGregorianFor(7, 1, new Date(today.getFullYear(), today.getMonth(), today.getDate() - 30))
  if (!first) return null
  for (let i = 0; i < 7; i++) {
    const d = new Date(first.getFullYear(), first.getMonth(), first.getDate() + i, 12)
    if (d.getDay() === 4) return d
  }
  return null
}

const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12)
const dateOf = (s: Station): Date | null => {
  if (s.day === null) return firstThursdayOfRajab()
  // im laufenden Rajab ab dem 1. suchen, damit vergangene Tage dieses Monats gefunden werden
  const from = isRajab ? new Date(today.getFullYear(), today.getMonth(), today.getDate() - todayHijri.day + 1) : today
  const d = nextGregorianFor(7, s.day, from)
  // Nächte beginnen am Abend vor dem Tag
  if (d && s.night) return new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1, 12)
  return d
}

const stationDates = computed(() => stations.map((s) => {
  const d = dateOf(s)
  const past = d ? d < startOfToday : false
  let label = ''
  if (d) {
    const fmt = (x: Date) => formatDate(x, locale.value)
    label = s.night ? t('rajab.fromEvening', { date: fmt(d) }) : fmt(d)
    if (s.key === 'bid') {
      const end = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 3, 12)
      label = t('rajab.range', { a: fmt(d), b: fmt(end) })
    }
  }
  return { key: s.key, label, past }
}))

const nextStation = computed(() => {
  const idx = stationDates.value.findIndex(x => !x.past && x.label)
  return idx >= 0 ? { station: stations[idx]!, date: stationDates.value[idx]! } : null
})
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 pt-10 pb-16">
    <header class="flex flex-col gap-2">
      <span v-if="!isAr" class="font-arabic text-[30px] text-gold" lang="ar" dir="rtl">شهر رجب</span>
      <h1 class="font-head text-3xl leading-tight md:text-4xl">{{ t('rajab.heading') }}</h1>
      <p class="max-w-[65ch] text-mute">{{ t('rajab.intro') }}</p>
    </header>

    <!-- Heute im Rajab -->
    <ClientOnly>
      <section class="mt-6 rounded-xl border border-line bg-surf p-5">
        <template v-if="isRajab">
          <p class="text-sm font-semibold uppercase tracking-wider text-gold">{{ t('rajab.today') }}</p>
          <p class="mt-1 font-head text-2xl">{{ t('rajab.todayDate', { day: todayHijri.day, year: todayHijri.year }) }}</p>
        </template>
        <template v-else>
          <p class="text-sm font-semibold uppercase tracking-wider text-gold">{{ t('rajab.nextRajab') }}</p>
          <p class="mt-1 text-mute">{{ t('rajab.nextRajabText') }}</p>
        </template>
        <p v-if="nextStation" class="mt-2 text-[15px]">
          {{ t('rajab.next') }} <b>{{ stationTitle(nextStation.station) }}</b>{{ isAr ? '،' : ',' }} {{ nextStation.date.label }}
        </p>
      </section>
    </ClientOnly>

    <!-- Jeden Tag -->
    <section class="mt-10">
      <h2 class="mb-3 flex items-center gap-2 font-head text-2xl">
        <Khatam class="h-4 w-4 text-gold" />{{ t('rajab.daily') }}
      </h2>
      <div class="grid gap-3 md:grid-cols-2">
        <NuxtLink
          v-for="d in dailyLinks"
          :key="d.id"
          :to="localePath(`/${d.id}`)"
          class="flex flex-col gap-1 rounded-xl border border-line bg-surf p-4 transition-colors hover:border-gold"
        >
          <span class="font-medium">{{ duaName(d, locale) }}</span>
          <span v-if="d.ar && !isAr" class="font-arabic text-lg text-link dark:text-gold" lang="ar" dir="rtl">{{ d.ar }}</span>
        </NuxtLink>
      </div>
      <ul class="mt-5 flex list-none flex-col gap-3 p-0 text-[15px] leading-relaxed">
        <li><b>{{ t('rajab.fastingLabel') }}</b> {{ t('rajab.fastingText') }}</li>
        <li><b>{{ t('rajab.ikhlasLabel') }}</b> {{ t('rajab.ikhlasText') }}</li>
        <li><b>{{ t('rajab.salmanLabel') }}</b> {{ t('rajab.salmanText') }}</li>
      </ul>
    </section>

    <!-- Besondere Tage -->
    <section class="mt-10">
      <h2 class="mb-3 flex items-center gap-2 font-head text-2xl">
        <Khatam class="h-4 w-4 text-gold" />{{ t('rajab.special') }}
      </h2>
      <ol class="flex list-none flex-col gap-3 p-0">
        <li
          v-for="(s, i) in stations"
          :key="s.key"
          class="rounded-xl border border-line bg-surf p-4"
        >
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h3 class="font-head text-xl">{{ stationTitle(s) }}</h3>
            <ClientOnly>
              <span
                v-if="stationDates[i]?.label"
                class="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                :class="stationDates[i]?.past ? 'bg-bg text-mute' : 'bg-gold-soft text-ink'"
              >
                {{ stationDates[i]?.past ? `${t('rajab.past')} · ` : '' }}{{ stationDates[i]?.label }}
              </span>
            </ClientOnly>
          </div>
          <ul class="mt-2 flex list-disc flex-col gap-1.5 ps-5 text-[15px] leading-relaxed">
            <li v-for="(item, j) in stationItems(s)" :key="j">{{ item }}</li>
          </ul>
          <div v-if="s.links" class="mt-3 flex flex-wrap gap-2">
            <NuxtLink
              v-for="id in s.links"
              :key="id"
              :to="localePath(`/${id}`)"
              class="rounded-lg bg-accent px-3 py-1.5 text-sm font-semibold text-on-accent"
            >
              {{ t('rajab.read', { name: duaName(dua(id), locale) }) }}
            </NuxtLink>
          </div>
        </li>
      </ol>
    </section>

    <p class="mt-10 max-w-[65ch] text-sm text-mute">{{ t('rajab.source') }}</p>
  </div>
</template>
