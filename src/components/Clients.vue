<template>
  <section
    id="klien"
    aria-labelledby="clients-title"
    class="bg-white border-b border-slate-200 py-10 sm:py-12"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto mb-8">
        <h2 id="clients-title" class="text-lg sm:text-xl font-bold text-brand-navy">
          {{ t('clients.heading') }}
        </h2>
        <p class="mt-1 text-sm text-slate-600">
          {{ t('clients.subheading') }}
        </p>
      </div>

      <ul class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
        <li
          v-for="client in clients"
          :key="client.name"
          class="flex flex-col items-center justify-center p-3 rounded-lg border border-slate-200 bg-slate-50/70 text-center min-h-[84px]"
        >
          <div class="h-10 flex items-center justify-center mb-1.5">
            <img
              v-if="client.logo"
              :src="client.logo"
              :alt="client.name"
              loading="lazy"
              decoding="async"
              class="max-h-9 max-w-[90px] w-auto object-contain"
            />
            <span v-else class="text-xs font-extrabold tracking-wide text-brand-navy">
              {{ client.name }}
            </span>
          </div>
          <span class="text-[11px] font-semibold text-slate-700 leading-tight">
            {{ client.name }}
          </span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { clients } from '../data/clients';
import { useI18n } from '../i18n';

const { t } = useI18n();
</script>
