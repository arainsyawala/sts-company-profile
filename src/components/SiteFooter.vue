<template>
  <footer class="bg-slate-950 text-slate-300 border-t border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
        <!-- Brand -->
        <div class="md:col-span-5 space-y-4">
          <div class="flex items-center gap-3">
            <img
              src="/logo.png"
              alt=""
              width="36"
              height="36"
              class="w-9 h-9 rounded-full bg-white p-0.5 object-contain"
            />
            <span class="font-extrabold text-base tracking-wide text-white">
              {{ company.name }}
            </span>
          </div>
          <p class="text-sm text-slate-400 leading-relaxed max-w-sm">
            {{ t('footer.tagline') }}
          </p>
          <a
            :href="company.companyProfilePdf"
            download="CV-Surya-Terang-Sejahtera-Company-Profile.pdf"
            class="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 hover:text-white underline underline-offset-4"
          >
            {{ t('about.downloadPdf') }}
          </a>
        </div>

        <!-- Navigation -->
        <div class="md:col-span-3">
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            {{ t('footer.navTitle') }}
          </h3>
          <ul class="space-y-2 text-sm">
            <li><a href="#layanan" class="hover:text-white transition-colors">{{ t('nav.services') }}</a></li>
            <li><a href="#proses" class="hover:text-white transition-colors">{{ t('nav.process') }}</a></li>
            <li><a href="#tentang" class="hover:text-white transition-colors">{{ t('nav.about') }}</a></li>
            <li><a href="#faq" class="hover:text-white transition-colors">{{ t('nav.faq') }}</a></li>
            <li><a href="#kontak" class="hover:text-white transition-colors">{{ t('nav.contact') }}</a></li>
          </ul>
        </div>

        <!-- Contact Summary -->
        <div class="md:col-span-4">
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            {{ t('footer.contactTitle') }}
          </h3>
          <ul class="space-y-2 text-sm text-slate-300">
            <li>
              <span class="text-slate-400">PIC:</span> {{ company.contactPerson }}
            </li>
            <li class="flex flex-wrap gap-x-3 gap-y-1 font-mono">
              <a
                v-for="phone in company.phones"
                :key="phone.id"
                :href="telLink(phone.intl)"
                class="hover:text-white underline decoration-slate-600 underline-offset-4"
              >
                {{ phone.display }}
              </a>
            </li>
            <li>
              <a
                :href="mailtoLink()"
                class="hover:text-white underline decoration-slate-600 underline-offset-4"
              >
                {{ company.email }}
              </a>
            </li>
            <li class="text-slate-400 text-xs leading-relaxed pt-1">
              {{ company.address }}
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-800 text-xs text-slate-400 flex flex-col sm:flex-row justify-between gap-2">
        <p>&copy; {{ new Date().getFullYear() }} {{ company.name }}. {{ t('footer.rights') }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { company } from '../data/company';
import { useI18n } from '../i18n';
import { telLink, mailtoLink } from '../utils/contact';

const { t } = useI18n();
</script>
