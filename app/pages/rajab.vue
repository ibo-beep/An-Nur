<script setup lang="ts">
import type { DuaEntry } from '~/utils/duaIndex'

useSeoMeta({
  title: 'Der Monat Rajab – Amal, Duas und besondere Tage',
  description: 'Alle Amal für den Monat Rajab: tägliche Duas, Dhikr und Istighfār, Laylat ar-Raghāʾib, die Ayyām al-Bīḍ, der 15. Rajab und der Tag der Mabʿath, mit Daten für dieses Jahr.',
  ogTitle: 'Der Monat Rajab | An-Nur'
})

const dua = (id: string) => duaIndex.find(d => d.id === id) as DuaEntry

interface Station {
  key: string
  /** Hijri-Tag im Rajab; null = wird gesondert berechnet (erster Donnerstag) */
  day: number | null
  /** true = die Handlungen beginnen am Abend davor */
  night?: boolean
  title: string
  items: string[]
  links?: string[]
}

const stations: Station[] = [
  {
    key: 'raghaib', day: null, night: true, title: 'Laylat ar-Raghāʾib',
    items: [
      'Die Nacht zum ersten Freitag im Rajab.',
      'Am ersten Donnerstag des Rajab fasten.',
      'Zwischen Maghrib und ʿIshāʾ zwölf Rakʿa beten, jeweils zwei Rakʿa mit einem Salām: in jeder Rakʿa einmal al-Fātiḥa, dreimal al-Qadr und zwölfmal al-Ikhlāṣ.',
      'Danach 70-mal Salawat auf Muhammad und seine Familie. In der Niederwerfung 70-mal „Subbūḥun quddūsun rabbu l-malāʾikati wa r-rūḥ“, im Sitzen 70-mal „Rabbi ghfir wa rḥam wa tajāwaz ʿammā taʿlamu innaka anta l-ʿaliyyu l-ʿaẓīm“, dann wieder in der Niederwerfung 70-mal das erste.',
      'Zum Schluss in der Niederwerfung die eigenen Anliegen vor Allah bringen.'
    ]
  },
  {
    key: 'bid', day: 13, night: true, title: 'Ayyām al-Bīḍ (13.–15. Rajab)',
    items: [
      'Die drei hellen Tage und Nächte in der Mitte des Monats.',
      'An den drei Tagen fasten. Das ist auch die Voraussetzung für Amal Umm Dāwūd am 15. Rajab.',
      'In der 13. Nacht zwei Rakʿa, in der 14. Nacht vier Rakʿa, in der 15. Nacht sechs Rakʿa: in jeder Rakʿa al-Fātiḥa, Yā-Sīn, al-Mulk und al-Ikhlāṣ.'
    ]
  },
  {
    key: 'ali', day: 13, title: 'Geburtstag von Imam Ali (a.s.)',
    items: [
      'Am 13. Rajab wurde Imam Ali (a.s.) in der Kaaba geboren.',
      'Ein Tag der Freude, an dem viele Gemeinden zusammenkommen.'
    ]
  },
  {
    key: 'nisf-nacht', day: 15, night: true, title: 'Nacht zum 15. Rajab',
    items: [
      'Ghusl.',
      'Die Nacht in Gebet und Gottesgedenken verbringen.',
      'Ziyara von Imam al-Hussain (a.s.).'
    ]
  },
  {
    key: 'nisf', day: 15, title: '15. Rajab',
    items: [
      'Ghusl und Ziyara von Imam al-Hussain (a.s.).',
      'Vier Rakʿa beten und danach das Dua von Imam Ali (a.s.) sprechen.',
      'Die zweiten zehn Rakʿa des Gebets von Salmān al-Fārisī.',
      'Amal Umm Dāwūd: Wer am 13., 14. und 15. gefastet hat, nimmt am 15. kurz vor Mittag Ghusl, betet Ẓuhr und ʿAṣr und liest danach in Richtung Qibla al-Fātiḥa und al-Ikhlāṣ je 100-mal, Āyat al-Kursī 10-mal und eine Reihe von Suren (wer das nicht schafft, liest 1000-mal al-Ikhlāṣ). Danach folgt das lange Dua Umm Dāwūd. Den genauen Ablauf und das Dua findest du in Mafātīḥ al-Jinān.'
    ],
    links: ['rajab_nisf']
  },
  {
    key: 'mabath-nacht', day: 27, night: true, title: 'Laylat al-Mabʿath',
    items: [
      'Die Nacht, in der die Sendung des Propheten (s.) begann.',
      'Zwölf Rakʿa zu einer beliebigen Zeit der Nacht, jeweils mit al-Fātiḥa und einer weiteren Sure, mit anschließenden Lobpreisungen. Den Ablauf findest du in Mafātīḥ al-Jinān.'
    ]
  },
  {
    key: 'mabath', day: 27, title: 'Tag der Mabʿath (27. Rajab)',
    items: [
      'Fasten, Ghusl, Ziyara des Propheten (s.) und von Imam Ali (a.s.).',
      'Viele Salawat auf den Propheten und seine Familie.',
      'Eine Spende geben.',
      'Das Dua des Tages.'
    ],
    links: ['rajab_mabath']
  }
]

const dailyLinks = ['rajab_arjuhu', 'rajab_khaba', 'rajab_hawaij', 'rajab_dhikr', 'rajab_nacht'].map(dua)

// Daten für das aktuelle bzw. nächste Rajab (nur im Browser, damit Server und Browser nicht abweichen)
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
    label = s.night ? `ab ${formatGerman(d)} abends` : formatGerman(d)
    if (s.key === 'bid') {
      const end = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 3, 12)
      label = `${formatGerman(d)} abends bis ${formatGerman(end)}`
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
      <span class="font-arabic text-[30px] text-gold" lang="ar" dir="rtl">شهر رجب</span>
      <h1 class="font-head text-3xl leading-tight md:text-4xl">Der Monat Rajab</h1>
      <p class="max-w-[65ch] text-mute">
        Rajab ist einer der vier heiligen Monate. Er gilt als Monat Imam Alis (a.s.) und als Vorbereitung auf Shaʿbān und Ramadan.
        Hier findest du die Amal für jeden Tag und für die besonderen Tage und Nächte.
      </p>
    </header>

    <!-- Heute im Rajab -->
    <ClientOnly>
      <section class="mt-6 rounded-xl border border-line bg-surf p-5">
        <template v-if="isRajab">
          <p class="text-sm font-semibold uppercase tracking-wider text-gold">Heute</p>
          <p class="mt-1 font-head text-2xl">{{ todayHijri.day }}. Rajab {{ todayHijri.year }}</p>
        </template>
        <template v-else>
          <p class="text-sm font-semibold uppercase tracking-wider text-gold">Der nächste Rajab</p>
          <p class="mt-1 text-mute">Im Moment ist kein Rajab. Die Daten unten gelten für den nächsten Rajab.</p>
        </template>
        <p v-if="nextStation" class="mt-2 text-[15px]">
          Als Nächstes: <b>{{ nextStation.station.title }}</b>, {{ nextStation.date.label }}
        </p>
      </section>
    </ClientOnly>

    <!-- Jeden Tag -->
    <section class="mt-10">
      <h2 class="mb-3 flex items-center gap-2 font-head text-2xl">
        <Khatam class="h-4 w-4 text-gold" />Jeden Tag im Rajab
      </h2>
      <div class="grid gap-3 md:grid-cols-2">
        <NuxtLink
          v-for="d in dailyLinks"
          :key="d.id"
          :to="`/${d.id}`"
          class="flex flex-col gap-1 rounded-xl border border-line bg-surf p-4 transition-colors hover:border-gold"
        >
          <span class="font-medium">{{ d.name }}</span>
          <span v-if="d.ar" class="font-arabic text-lg text-link dark:text-gold" lang="ar" dir="rtl">{{ d.ar }}</span>
        </NuxtLink>
      </div>
      <ul class="mt-5 flex list-none flex-col gap-3 p-0 text-[15px] leading-relaxed">
        <li><b>Fasten:</b> Fasten im Rajab ist sehr empfohlen, auch an einzelnen Tagen. Wer nicht fasten kann, gibt jeden Tag eine kleine Spende, zum Beispiel ein Brot, oder spricht jeden Tag 100-mal die Lobpreisung „Subḥāna l-ilāhi l-jalīl …“.</li>
        <li><b>Sure al-Ikhlāṣ:</b> im ganzen Monat 10.000-mal lesen. Wer das nicht schafft, liest sie 1000-mal, sonst 100-mal.</li>
        <li><b>Gebet von Salmān al-Fārisī:</b> 30 Rakʿa im Monat, je zehn am Anfang, in der Mitte und am Ende, jeweils zwei Rakʿa mit einem Salām. In jeder Rakʿa einmal al-Fātiḥa, dreimal al-Ikhlāṣ und dreimal al-Kāfirūn. Nach jedem Salām die Hände heben und die überlieferten Worte sprechen (siehe Mafātīḥ al-Jinān).</li>
      </ul>
    </section>

    <!-- Besondere Tage -->
    <section class="mt-10">
      <h2 class="mb-3 flex items-center gap-2 font-head text-2xl">
        <Khatam class="h-4 w-4 text-gold" />Besondere Tage und Nächte
      </h2>
      <ol class="flex list-none flex-col gap-3 p-0">
        <li
          v-for="(s, i) in stations"
          :key="s.key"
          class="rounded-xl border border-line bg-surf p-4"
        >
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h3 class="font-head text-xl">{{ s.title }}</h3>
            <ClientOnly>
              <span
                v-if="stationDates[i]?.label"
                class="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                :class="stationDates[i]?.past ? 'bg-bg text-mute' : 'bg-gold-soft text-ink'"
              >
                {{ stationDates[i]?.past ? 'vorbei · ' : '' }}{{ stationDates[i]?.label }}
              </span>
            </ClientOnly>
          </div>
          <ul class="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed">
            <li v-for="(item, j) in s.items" :key="j">{{ item }}</li>
          </ul>
          <div v-if="s.links" class="mt-3 flex flex-wrap gap-2">
            <NuxtLink
              v-for="id in s.links"
              :key="id"
              :to="`/${id}`"
              class="rounded-lg bg-accent px-3 py-1.5 text-sm font-semibold text-on-accent"
            >
              {{ dua(id).name }} lesen
            </NuxtLink>
          </div>
        </li>
      </ol>
    </section>

    <p class="mt-10 max-w-[65ch] text-sm text-mute">
      Zusammengestellt nach dem Heft „Aʿmāl Shahr Rajab“ und Mafātīḥ al-Jinān. Die Daten sind nach dem Umm-al-Qura-Kalender berechnet und können je nach Mondsichtung um einen Tag abweichen.
    </p>
  </div>
</template>
