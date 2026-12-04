<template>
  <section
    id="kontak"
    aria-labelledby="contact-title"
    class="py-16 sm:py-20 bg-brand-navy bg-blueprint text-white"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mb-10">
        <p class="text-xs font-bold uppercase tracking-wider text-blue-300">
          {{ t('contact.eyebrow') }}
        </p>
        <h2
          id="contact-title"
          class="mt-2 text-2xl sm:text-3xl font-extrabold text-white tracking-tight"
        >
          {{ t('contact.heading') }}
        </h2>
        <p class="mt-3 text-base text-slate-200 leading-relaxed">
          {{ t('contact.subheading') }}
        </p>
      </div>

      <!-- 4 Action Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <!-- Phone 1 -->
        <div class="bg-white text-brand-ink rounded-xl p-5 flex flex-col justify-between shadow-sm">
          <div>
            <p class="text-xs font-bold uppercase tracking-wider text-slate-500">
              {{ t('contact.waPrimaryTitle') }}
            </p>
            <p class="mt-2 text-lg font-extrabold font-mono text-brand-navy">
              {{ company.phones[0].display }}
            </p>
            <p class="mt-1 text-sm text-slate-600">{{ company.contactPerson }}</p>
          </div>
          <div class="mt-5 grid grid-cols-2 gap-2">
            <ContactButton
              :href="waLink(company.phones[0].intl, t('hero.waGreeting'))"
              variant="whatsapp"
              size="md"
              class="w-full"
            >
              WhatsApp
            </ContactButton>
            <ContactButton
              :href="telLink(company.phones[0].intl)"
              variant="outline"
              size="md"
              icon="phone"
              class="w-full"
            >
              {{ t('contact.callNow') }}
            </ContactButton>
          </div>
        </div>

        <!-- Phone 2 -->
        <div class="bg-white text-brand-ink rounded-xl p-5 flex flex-col justify-between shadow-sm">
          <div>
            <p class="text-xs font-bold uppercase tracking-wider text-slate-500">
              {{ t('contact.waSecondaryTitle') }}
            </p>
            <p class="mt-2 text-lg font-extrabold font-mono text-brand-navy">
              {{ company.phones[1].display }}
            </p>
            <p class="mt-1 text-sm text-slate-600">{{ company.contactPerson }}</p>
          </div>
          <div class="mt-5 grid grid-cols-2 gap-2">
            <ContactButton
              :href="waLink(company.phones[1].intl, t('hero.waGreeting'))"
              variant="whatsapp"
              size="md"
              class="w-full"
            >
              WhatsApp
            </ContactButton>
            <ContactButton
              :href="telLink(company.phones[1].intl)"
              variant="outline"
              size="md"
              icon="phone"
              class="w-full"
            >
              {{ t('contact.callNow') }}
            </ContactButton>
          </div>
        </div>

        <!-- Email -->
        <div class="bg-white text-brand-ink rounded-xl p-5 flex flex-col justify-between shadow-sm">
          <div>
            <p class="text-xs font-bold uppercase tracking-wider text-slate-500">
              {{ t('contact.emailTitle') }}
            </p>
            <p class="mt-2 text-sm sm:text-base font-bold text-brand-navy break-all">
              {{ company.email }}
            </p>
          </div>
          <div class="mt-5 flex gap-2">
            <ContactButton
              :href="mailtoLink()"
              variant="email"
              size="md"
              class="flex-1"
            >
              {{ t('contact.sendEmail') }}
            </ContactButton>
            <button
              type="button"
              @click="copyEmail"
              class="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-brand-navy hover:bg-slate-50"
              :aria-label="t('contact.copyEmail')"
            >
              <Icon name="copy" size-class="w-4 h-4" />
              <span>{{ copied ? t('contact.copied') : t('contact.copyEmail') }}</span>
            </button>
          </div>
          <span class="sr-only" aria-live="polite">
            {{ copied ? t('contact.copied') : '' }}
          </span>
        </div>

        <!-- Address -->
        <div class="bg-white text-brand-ink rounded-xl p-5 flex flex-col justify-between shadow-sm">
          <div>
            <p class="text-xs font-bold uppercase tracking-wider text-slate-500">
              {{ t('contact.addressTitle') }}
            </p>
            <p class="mt-2 text-sm text-slate-700 leading-relaxed">
              {{ company.address }}
            </p>
          </div>
          <div class="mt-5">
            <ContactButton
              :href="company.mapsUrl"
              variant="outline"
              size="md"
              icon="external"
              class="w-full"
            >
              {{ t('contact.openMaps') }}
            </ContactButton>
          </div>
        </div>
      </div>

      <!-- Hours & Click-to-Load Map -->
      <div class="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div class="lg:col-span-4 bg-white/10 border border-white/15 rounded-xl p-5 flex flex-col justify-center">
          <div class="flex items-center gap-2 text-blue-300 text-xs font-bold uppercase tracking-wider">
            <Icon name="clock" size-class="w-4 h-4" />
            <span>{{ t('contact.hoursLabel') }}</span>
          </div>
          <p class="mt-2 text-base font-semibold text-white">
            {{ pick(company.hours) }}
          </p>
          <p class="mt-1 text-sm text-slate-300">
            {{ pick(company.serviceArea) }}
          </p>
        </div>

        <div class="lg:col-span-8 bg-white/10 border border-white/15 rounded-xl overflow-hidden min-h-[200px] flex items-center justify-center">
          <iframe
            v-if="mapLoaded"
            :src="company.mapsEmbedUrl"
            title="Lokasi Workshop CV. Surya Terang Sejahtera"
            class="w-full h-64 border-0"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          />
          <div v-else class="p-6 text-center space-y-3">
            <button
              type="button"
              @click="mapLoaded = true"
              class="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-white text-brand-navy font-semibold text-sm hover:bg-slate-100 transition-colors"
            >
              <Icon name="mapPin" size-class="w-4 h-4 text-brand-steel" />
              <span>{{ t('contact.mapLoadBtn') }}</span>
            </button>
            <p class="text-xs text-slate-300">
              {{ t('contact.mapNote') }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { company } from '../data/company';
import { useI18n } from '../i18n';
import { waLink, telLink, mailtoLink } from '../utils/contact';
import ContactButton from './ContactButton.vue';
import Icon from './Icon.vue';

const { t, pick } = useI18n();
const copied = ref(false);
const mapLoaded = ref(false);

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(company.email);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2500);
  } catch {
    // Clipboard API unavailable; mailto button remains usable
  }
}
</script>
