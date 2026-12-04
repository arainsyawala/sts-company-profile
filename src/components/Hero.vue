<template>
  <section
    aria-labelledby="hero-title"
    class="bg-brand-navy bg-blueprint text-white border-b border-slate-800"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <!-- Text Content -->
        <div class="lg:col-span-7 space-y-6">
          <p class="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider uppercase text-blue-300 bg-white/5 border border-white/10 rounded-full px-3.5 py-1.5">
            {{ t('hero.eyebrow') }}
          </p>

          <h1
            id="hero-title"
            class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white"
          >
            {{ t('hero.title') }}
          </h1>

          <p class="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {{ t('hero.subtitle') }}
          </p>

          <!-- CTAs -->
          <div class="flex flex-col sm:flex-row gap-3 pt-1">
            <ContactButton
              :href="waLink(primaryPhone.intl, t('hero.waGreeting'))"
              variant="whatsapp"
              size="lg"
            >
              {{ t('hero.ctaWa') }}
            </ContactButton>

            <a
              :href="telLink(primaryPhone.intl)"
              class="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-base font-semibold rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <Icon name="phone" size-class="w-4 h-4 shrink-0" />
              <span>{{ t('hero.ctaTel') }}: {{ primaryPhone.display }}</span>
            </a>
          </div>

          <!-- Trust Strip -->
          <ul class="pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-slate-200">
            <li
              v-for="(item, idx) in t('hero.trust')"
              :key="idx"
              class="flex items-center gap-2"
            >
              <Icon name="check" size-class="w-4 h-4 text-blue-300 shrink-0" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <!-- Real Project Photo -->
        <div class="lg:col-span-5">
          <div class="relative rounded-xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl">
            <img
              src="/images/projects/dust-collector.webp"
              :alt="t('hero.heroImageAlt')"
              width="307"
              height="252"
              fetchpriority="high"
              decoding="async"
              class="w-full aspect-[4/3] object-cover"
            />
            <div class="px-4 py-3 bg-brand-navy/90 border-t border-white/10 flex items-center justify-between text-xs text-slate-200">
              <span class="font-semibold">Dust Collector &amp; Ducting System</span>
              <span class="text-blue-300 font-mono">Cimuning, Bekasi</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { company } from '../data/company';
import { useI18n } from '../i18n';
import { waLink, telLink } from '../utils/contact';
import ContactButton from './ContactButton.vue';
import Icon from './Icon.vue';

const { t } = useI18n();
const primaryPhone = company.phones[0];
</script>
