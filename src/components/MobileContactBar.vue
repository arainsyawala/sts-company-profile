<template>
  <div
    class="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-slate-200 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(15,23,42,0.08)]"
  >
    <div class="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
      <ContactButton
        :href="waLink(primaryPhone.intl, t('hero.waGreeting'))"
        variant="whatsapp"
        size="lg"
        class="w-full"
      >
        {{ t('mobileBar.whatsapp') }}
      </ContactButton>

      <ContactButton
        :href="telLink(primaryPhone.intl)"
        variant="phone"
        size="lg"
        class="w-full"
      >
        {{ t('mobileBar.call') }}
      </ContactButton>
    </div>
  </div>
</template>

<script setup>
import { company } from '../data/company';
import { useI18n } from '../i18n';
import { waLink, telLink } from '../utils/contact';
import ContactButton from './ContactButton.vue';

const { t } = useI18n();
const primaryPhone = company.phones[0];
</script>
