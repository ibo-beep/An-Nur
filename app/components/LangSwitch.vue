<script setup lang="ts">
// Sprachumschalter: echte Links (/, /ar, /en), damit auch Suchmaschinen alle Sprachen finden
const { locale, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const options = [
  { code: 'de', short: 'DE', name: 'Deutsch' },
  { code: 'ar', short: 'ع', name: 'العربية' },
  { code: 'en', short: 'EN', name: 'English' }
] as const
</script>

<template>
  <nav
    :aria-label="t('nav.language')"
    class="inline-flex items-center gap-0.5 rounded-full border border-line bg-surf p-[3px]"
  >
    <NuxtLink
      v-for="o in options"
      :key="o.code"
      :to="switchLocalePath(o.code)"
      :hreflang="o.code"
      :lang="o.code"
      :title="o.name"
      :aria-current="locale === o.code ? 'true' : undefined"
      class="min-w-[32px] rounded-full px-2 py-1 text-center text-xs font-semibold transition-colors"
      :class="[
        locale === o.code ? 'bg-accent text-on-accent' : 'text-mute hover:text-ink',
        o.code === 'ar' ? 'font-arabic text-[15px] leading-[18px]' : 'leading-[18px]'
      ]"
    >
      {{ o.short }}
    </NuxtLink>
  </nav>
</template>
