<template>
  <section
    id="proses"
    aria-labelledby="process-title"
    class="py-16 sm:py-20 bg-white border-b border-slate-200"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-2xl mb-12">
        <p class="text-xs font-bold uppercase tracking-wider text-brand-steel">
          {{ t('process.eyebrow') }}
        </p>
        <h2
          id="process-title"
          class="mt-2 text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight"
        >
          {{ t('process.heading') }}
        </h2>
      </div>

      <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        <li
          v-for="(step, index) in t('process.steps')"
          :key="index"
          class="relative rounded-xl border border-slate-200 bg-slate-50/70 p-5 flex flex-col"
        >
          <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-brand-navy text-white text-sm font-mono font-bold mb-4">
            0{{ index + 1 }}
          </span>
          <h3 class="text-base font-bold text-brand-navy">
            {{ step.title }}
          </h3>
          <p class="mt-2 text-sm text-slate-600 leading-relaxed">
            {{ step.desc }}
          </p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '../i18n';

const { t } = useI18n();
</script>
