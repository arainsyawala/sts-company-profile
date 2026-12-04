<template>
  <section
    id="faq"
    aria-labelledby="faq-title"
    class="py-16 sm:py-20 bg-white border-b border-slate-200"
  >
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="mb-10">
        <p class="text-xs font-bold uppercase tracking-wider text-brand-steel">
          {{ t('faq.eyebrow') }}
        </p>
        <h2
          id="faq-title"
          class="mt-2 text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight"
        >
          {{ t('faq.heading') }}
        </h2>
        <p class="mt-2 text-base text-slate-600">
          {{ t('faq.subheading') }}
        </p>
      </div>

      <div class="space-y-3">
        <details
          v-for="(item, idx) in t('faq.items')"
          :key="idx"
          class="group rounded-xl border border-slate-200 bg-slate-50/70 open:bg-white open:border-brand-steel/40 transition-colors"
        >
          <summary
            class="flex items-center justify-between gap-4 px-5 py-4 min-h-[52px] cursor-pointer list-none font-semibold text-brand-navy text-sm sm:text-base select-none [&::-webkit-details-marker]:hidden"
          >
            <span>{{ item.q }}</span>
            <Icon
              name="chevronDown"
              size-class="w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div class="px-5 pb-4 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-200/70">
            {{ item.a }}
          </div>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from '../i18n';
import Icon from './Icon.vue';

const { t } = useI18n();
</script>
