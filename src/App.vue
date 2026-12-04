<template>
  <div class="min-h-screen bg-white flex flex-col font-sans text-brand-ink pb-16 md:pb-0">
    <a
      href="#konten"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-brand-navy focus:text-white focus:font-semibold focus:shadow-lg"
    >
      {{ t('skipToContent') }}
    </a>

    <SiteHeader />

    <main id="konten" class="flex-grow">
      <router-view />
    </main>

    <SiteFooter />
    <MobileContactBar />
  </div>
</template>

<script setup>
import { useI18n } from './i18n';
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';
import MobileContactBar from './components/MobileContactBar.vue';

const { t } = useI18n();
</script>
