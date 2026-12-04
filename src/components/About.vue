<template>
  <section
    id="tentang"
    aria-labelledby="about-title"
    class="py-16 sm:py-20 bg-brand-mist/40 border-b border-slate-200"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <!-- Text & Legalitas -->
        <div class="lg:col-span-7 space-y-5">
          <div>
            <p class="text-xs font-bold uppercase tracking-wider text-brand-steel">
              {{ t('about.eyebrow') }}
            </p>
            <h2
              id="about-title"
              class="mt-2 text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight"
            >
              {{ t('about.heading') }}
            </h2>
          </div>

          <p class="text-base text-slate-700 leading-relaxed">
            {{ t('about.p1') }}
          </p>

          <p class="text-base text-slate-700 leading-relaxed">
            {{ t('about.p2') }}
          </p>

          <blockquote class="border-l-4 border-brand-steel bg-white p-4 rounded-r-lg text-sm sm:text-base font-medium text-brand-navy shadow-sm">
            "{{ t('about.quote') }}"
          </blockquote>

          <!-- Legal & Service Area Box -->
          <div class="bg-white rounded-xl border border-slate-200 p-5">
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              {{ t('about.legalTitle') }}
            </h3>
            <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt class="text-slate-500">{{ t('about.legalEntityLabel') }}</dt>
                <dd class="font-semibold text-brand-navy mt-0.5">{{ t('about.legalEntityValue') }}</dd>
              </div>
              <div>
                <dt class="text-slate-500">{{ t('about.picLabel') }}</dt>
                <dd class="font-semibold text-brand-navy mt-0.5">{{ company.contactPerson }}</dd>
              </div>
              <div class="sm:col-span-2">
                <dt class="text-slate-500">{{ t('about.areaLabel') }}</dt>
                <dd class="font-semibold text-brand-navy mt-0.5">{{ pick(company.serviceArea) }}</dd>
              </div>
            </dl>
          </div>

          <!-- Download Company Profile PDF -->
          <div class="pt-1">
            <a
              :href="company.companyProfilePdf"
              download="CV-Surya-Terang-Sejahtera-Company-Profile.pdf"
              class="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-lg bg-brand-navy text-white text-sm sm:text-base font-semibold hover:bg-slate-800 transition-colors shadow-sm"
            >
              <Icon name="download" size-class="w-4 h-4 shrink-0" />
              <span>{{ t('about.downloadPdf') }}</span>
            </a>
          </div>
        </div>

        <!-- Real Workshop/On-Site Photo -->
        <div class="lg:col-span-5">
          <div class="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-md">
            <img
              src="/images/projects/balancing-impeller.webp"
              :alt="t('about.imageAlt')"
              width="450"
              height="314"
              loading="lazy"
              decoding="async"
              class="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { company } from '../data/company';
import { useI18n } from '../i18n';
import Icon from './Icon.vue';

const { t, pick } = useI18n();
</script>
