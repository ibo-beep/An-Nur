<template>
  <section class="mx-auto max-w-6xl px-4 pt-10 pb-16">
    <div class="mb-8 flex flex-col gap-2">
      <span v-if="locale !== 'ar'" class="font-arabic text-[26px] text-gold" lang="ar" dir="rtl">ليلة القدر</span>
      <h1 class="font-head text-3xl md:text-4xl">{{ t('lq.heading') }}</h1>
      <p class="max-w-[60ch] text-mute">{{ t('lq.sub') }}</p>
    </div>

    <div class="grid gap-6 md:grid-cols-3">
      <div
        v-for="(category, catIndex) in duaCategories"
        :key="catIndex"
        class="rounded-xl border border-line bg-surf p-4"
      >
        <h2 class="mb-2 flex items-center gap-2 border-b border-line pb-3 font-head text-xl">
          <Khatam class="h-3.5 w-3.5 text-gold" />{{ t('lq.night', { n: catIndex + 1 }) }}
        </h2>
        <ol class="flex flex-col">
          <li v-for="(item, itemIndex) in category.links" :key="itemIndex">
            <NuxtLink
              :to="localePath(item.url)"
              class="flex items-baseline gap-3 rounded border-b border-line/60 px-1.5 py-2.5 text-[14.5px] transition-colors last:border-0 hover:bg-cur"
            >
              <span class="w-5 shrink-0 text-end text-xs tabular-nums text-gold">{{ itemIndex + 1 }}</span>
              <span>{{ titleFor(item) }}</span>
            </NuxtLink>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup>
const { t, locale } = useI18n()
const localePath = useLocalePath()
useHead({ title: () => t('lq.seoTitle') })

// Name in der aktuellen Sprache aus dem Verzeichnis, sonst der Titel unten
const titleFor = (item) => {
  if (locale.value === 'de') return item.title
  const entry = duaIndex.find(d => `/${d.id}` === item.url)
  return entry ? duaName(entry, locale.value) : item.title
}

const duaCategories = [
  {
    name: "Nacht 1",
    links: [
      { title: "Sure al-Qadr", url: "/qadr" },
      { title: "Dua Abu Hamza al-Thumali", url: "/abu_hamza" },
      { title: "Dua Jawshan al Kabeer", url: "/jawshan" },
      { title: "Dua Kumail", url: "/kumail" },
      { title: "Dua al-Iftitah", url: "/iftitah" },
      { title: "Dua Allahumma inni amsaytu", url: "/allahumma" },
      { title: "Bittgebet des Korans", url: "/bittgebet_koran" },
      { title: "Ziyarat Imam al Hussain", url: "/ziyarat_hussain" },{ title: "Ziyarat Ali Al Akbar", url: "/ali_al_akbar" },
      { title: "Ziyarat Shohadaa Karbala", url: "/shohadaa" },
      { title: "Ziyarat Abu Fadl Abbas", url: "/abal_fadl" },
      { title: "Ziyarat Ashura", url: "/ashura" },

    ]
  },
  {
    name: "Nacht 2",
    links: [
      { title: "Sure al-Qadr", url: "/qadr" },
      { title: "Dua Abu Hamza al-Thumali", url: "/abu_hamza" },
      { title: "Dua Jawshan al Kabeer", url: "/jawshan" },
      { title: "Dua Kumail", url: "/kumail" },
      { title: "Dua al-Iftitah", url: "/iftitah" },
      { title: "Dua Allahumma inni amsaytu", url: "/allahumma" },
      { title: "Bittgebet des Korans", url: "/bittgebet_koran" },
      { title: "Ziyarat Imam al Hussain a.s.", url: "/ziyarat_hussain" },
      { title: "Ziyarat Imam Ali a.s.", url: "/ziyarat_ali" },
      { title: "Ziyarat Ali Al Akbar", url: "/ali_al_akbar" },
      { title: "Ziyarat Shohadaa Karbala", url: "/shohadaa" },
      { title: "Ziyarat Abu Fadl Abbas", url: "/abal_fadl" },
      { title: "Ziyarat Ashura", url: "/ashura" },
      { title: "Ziyarat Ameenallah", url: "/ziyarat_ameenallah" },
    ]
  },
  {
    name: "Nacht 3",
    links: [
      { title: "Sure al-Ankabut", url: "/al_ankabut" },
      { title: "Sure al-Room", url: "/al_room" },
      { title: "Sure ad-Dukhan", url: "/ad_dukhan" },
      { title: "Sure al-Qadr", url: "/qadr" },
      { title: "Dua al-Iftitah", url: "/iftitah" },
      { title: "Dua Imam Sajjad a.s.", url: "/dua_sajjad" },
      { title: "Dua Abu Hamza al-Thumali", url: "/abu_hamza" },
      { title: "Dua Jawshan al Kabeer", url: "/jawshan" },
      { title: "Dua Kumail", url: "/kumail" },
      { title: "Dua Allahumma inni amsaytu", url: "/allahumma" },
      { title: "Bittgebet des Korans", url: "/bittgebet_koran" },
      { title: "Ziyarat Ali Al Akbar", url: "/ali_al_akbar" },
      { title: "Ziyarat Shohadaa Karbala", url: "/shohadaa" },
      { title: "Ziyarat Abu Fadl Abbas", url: "/abal_fadl" },
      { title: "Ziyarat Imam al Hussain", url: "/ziyarat_hussain" },
      { title: "Ziyarat Ashura", url: "/ashura" },
    ]
  }
]
</script>
