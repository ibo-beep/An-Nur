<template>
  <div class="legal" lang="de" dir="ltr">
    <p v-if="locale !== 'de'" class="rounded-lg border border-line bg-surf px-3 py-2 text-sm text-mute" :lang="locale" :dir="locale === 'ar' ? 'rtl' : 'ltr'">{{ t('legal.onlyGerman') }}</p>
    <h1>Impressum</h1> 
<p>Angaben gemäß § 5 DDG</p> 
<p>ibrahim Hojeij<br> 
<br> 
Müllheimerstraße<br> 
79115 Freiburg <br> 
</p> 
<p> <strong>Vertreten durch: </strong><br>
Ibrahim Hojeij<br>
</p> 
<p><strong>Kontakt:</strong> <br>
Telefon: +49-17623248743<br>
E-Mail: <a>ibrahim.hojeij@myyahoo.com</a></p> 
<p><strong>Verbraucherstreitbeilegung / Universalschlichtungsstelle</strong>
<br>Wir nehmen nicht an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teil und sind dazu auch nicht verpflichtet.
</p> 
<p>Erstellt mit dem <a href="https://impressum-generator.de" rel="dofollow">Impressum-Generator</a> von WebsiteWissen.com, dem Ratgeber für <a href="https://websitewissen.com/website-erstellen" rel="dofollow">Website-Erstellung</a>, <a href="https://websitewissen.com/homepage-baukasten-vergleich" rel="dofollow">Homepage-Baukästen</a> und <a href="https://websitewissen.com/shopsysteme-vergleich" rel="dofollow">Shopsysteme</a>. Rechtstext von der <a href="https://www.kanzlei-hasselbach.de/" rel="dofollow">Kanzlei Hasselbach</a>. 
</p>
  </div>
</template>

<script setup>
const { t, locale } = useI18n()
useHead({ title: () => t('footer.imprint') })
</script>
