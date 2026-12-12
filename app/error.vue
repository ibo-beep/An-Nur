<script setup lang="ts">
const props = defineProps<{ error: { statusCode: number; statusMessage?: string } }>()
const is404 = computed(() => props.error?.statusCode === 404)
const { t } = useI18n()
const localePath = useLocalePath()

useHead({ title: () => (is404.value ? t('error.pageTitle404') : t('error.pageTitle')) })
</script>

<template>
  <NuxtLayout>
    <section class="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <Khatam class="h-8 w-8 text-gold" />
      <h1 class="font-head text-3xl md:text-4xl">
        {{ is404 ? t('error.title404') : t('error.title') }}
      </h1>
      <p class="text-mute">
        {{ is404 ? t('error.text404') : t('error.text') }}
      </p>
      <button
        type="button"
        class="mt-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent"
        @click="clearError({ redirect: localePath('/') })"
      >
        {{ t('error.home') }}
      </button>
    </section>
  </NuxtLayout>
</template>
