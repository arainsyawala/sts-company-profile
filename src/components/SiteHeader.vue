<template>
  <header class="bg-white/95 backdrop-blur border-b border-slate-200 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 gap-3">
        <!-- Brand Logo -->
        <a href="#" class="flex items-center gap-2.5 shrink-0 rounded-md py-1" aria-label="CV. Surya Terang Sejahtera">
          <img
            src="/logo.png"
            alt=""
            width="40"
            height="40"
            class="h-10 w-10 object-contain shrink-0"
          />
          <span class="font-extrabold text-brand-navy tracking-tight leading-tight text-sm sm:text-base">
            <span class="sm:hidden">CV. STS</span>
            <span class="hidden sm:inline">CV. Surya Terang Sejahtera</span>
          </span>
        </a>

        <!-- Desktop Navigation -->
        <nav class="hidden lg:flex items-center gap-6" :aria-label="t('nav.mainAria')">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="text-sm font-medium text-slate-700 hover:text-brand-steel transition-colors py-2"
          >
            {{ t(link.key) }}
          </a>
        </nav>

        <!-- Desktop Actions + Language Toggle -->
        <div class="hidden lg:flex items-center gap-3">
          <div
            class="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50"
            role="group"
            :aria-label="t('nav.langLabel')"
          >
            <button
              type="button"
              :aria-pressed="locale === 'id'"
              @click="setLocale('id')"
              :class="[
                'px-3 py-1.5 text-xs font-bold rounded-md transition-colors min-h-[40px] min-w-[40px]',
                locale === 'id' ? 'bg-brand-navy text-white' : 'text-slate-600 hover:text-brand-navy',
              ]"
            >
              ID
            </button>
            <button
              type="button"
              :aria-pressed="locale === 'en'"
              @click="setLocale('en')"
              :class="[
                'px-3 py-1.5 text-xs font-bold rounded-md transition-colors min-h-[40px] min-w-[40px]',
                locale === 'en' ? 'bg-brand-navy text-white' : 'text-slate-600 hover:text-brand-navy',
              ]"
            >
              EN
            </button>
          </div>

          <a
            :href="telLink(primaryPhone.intl)"
            class="hidden xl:inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-steel px-2 py-2"
          >
            <Icon name="phone" size-class="w-4 h-4 text-brand-steel" />
            <span>{{ primaryPhone.display }}</span>
          </a>

          <ContactButton
            :href="waLink(primaryPhone.intl, t('hero.waGreeting'))"
            variant="whatsapp"
            size="md"
          >
            {{ t('nav.whatsapp') }}
          </ContactButton>
        </div>

        <!-- Mobile & Tablet Controls -->
        <div class="flex lg:hidden items-center gap-2">
          <a
            :href="waLink(primaryPhone.intl, t('hero.waGreeting'))"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-wa text-white hover:bg-wa-dark"
            :aria-label="t('nav.whatsapp')"
          >
            <Icon name="whatsapp" size-class="w-5 h-5" />
          </a>

          <button
            ref="menuBtnRef"
            type="button"
            class="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-brand-navy hover:bg-slate-50"
            :aria-expanded="menuOpen"
            aria-controls="mobile-nav-panel"
            :aria-label="menuOpen ? t('nav.menuClose') : t('nav.menuOpen')"
            @click="menuOpen = !menuOpen"
          >
            <Icon :name="menuOpen ? 'close' : 'menu'" size-class="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile & Tablet Disclosure Panel -->
    <div
      v-if="menuOpen"
      id="mobile-nav-panel"
      class="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3"
    >
      <nav class="flex flex-col space-y-1" :aria-label="t('nav.mobileAria')">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="px-3 py-3 rounded-lg text-base font-medium text-slate-800 hover:bg-slate-50"
          @click="menuOpen = false"
        >
          {{ t(link.key) }}
        </a>
      </nav>

      <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
        <div
          class="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50"
          role="group"
          :aria-label="t('nav.langLabel')"
        >
          <button
            type="button"
            :aria-pressed="locale === 'id'"
            @click="setLocale('id')"
            :class="[
              'px-3.5 py-2 text-xs font-bold rounded-md min-h-[44px]',
              locale === 'id' ? 'bg-brand-navy text-white' : 'text-slate-600',
            ]"
          >
            ID
          </button>
          <button
            type="button"
            :aria-pressed="locale === 'en'"
            @click="setLocale('en')"
            :class="[
              'px-3.5 py-2 text-xs font-bold rounded-md min-h-[44px]',
              locale === 'en' ? 'bg-brand-navy text-white' : 'text-slate-600',
            ]"
          >
            EN
          </button>
        </div>

        <a
          :href="telLink(primaryPhone.intl)"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy py-2 px-3 rounded-lg border border-slate-200"
        >
          <Icon name="phone" size-class="w-4 h-4 text-brand-steel" />
          {{ primaryPhone.display }}
        </a>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { company } from '../data/company';
import { useI18n } from '../i18n';
import { waLink, telLink } from '../utils/contact';
import ContactButton from './ContactButton.vue';
import Icon from './Icon.vue';

const { locale, setLocale, t } = useI18n();
const primaryPhone = company.phones[0];
const menuOpen = ref(false);
const menuBtnRef = ref(null);

const navLinks = [
  { href: '#layanan', key: 'nav.services' },
  { href: '#proses', key: 'nav.process' },
  { href: '#tentang', key: 'nav.about' },
  { href: '#faq', key: 'nav.faq' },
  { href: '#kontak', key: 'nav.contact' },
];

function onKeydown(e) {
  if (e.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false;
    menuBtnRef.value?.focus();
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown));
onUnmounted(() => window.removeEventListener('keydown', onKeydown));
</script>
