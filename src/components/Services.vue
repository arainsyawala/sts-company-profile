<template>
  <section
    id="layanan"
    aria-labelledby="services-title"
    class="py-16 sm:py-20 bg-brand-mist/40 border-b border-slate-200"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mb-8">
        <p class="text-xs font-bold uppercase tracking-wider text-brand-steel">
          {{ t('services.eyebrow') }}
        </p>
        <h2
          id="services-title"
          class="mt-2 text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight"
        >
          {{ t('services.heading') }}
        </h2>
        <p class="mt-3 text-base text-slate-600 leading-relaxed">
          {{ t('services.subheading') }}
        </p>
      </div>

      <!-- Category Filter Tabs -->
      <div class="flex flex-wrap gap-2 mb-10" role="tablist" :aria-label="t('services.eyebrow')">
        <button
          type="button"
          role="tab"
          :aria-selected="activeCategory === 'all'"
          @click="activeCategory = 'all'"
          :class="[
            'min-h-[40px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors border',
            activeCategory === 'all'
              ? 'bg-brand-navy text-white border-brand-navy'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50',
          ]"
        >
          {{ t('services.allCategories') }}
        </button>

        <button
          v-for="cat in serviceCategories"
          :key="cat.id"
          type="button"
          role="tab"
          :aria-selected="activeCategory === cat.id"
          @click="activeCategory = cat.id"
          :class="[
            'min-h-[40px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors border',
            activeCategory === cat.id
              ? 'bg-brand-navy text-white border-brand-navy'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50',
          ]"
        >
          {{ pick(cat.label) }}
        </button>
      </div>

      <!-- Categories & Service Cards -->
      <div class="space-y-12">
        <div
          v-for="cat in visibleCategories"
          :key="cat.id"
          class="space-y-5"
        >
          <div class="flex items-center gap-3 border-b border-slate-300 pb-2.5">
            <h3 class="text-lg sm:text-xl font-bold text-brand-navy">
              {{ pick(cat.label) }}
            </h3>
            <span class="text-xs font-mono font-semibold text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded">
              {{ cat.items.length }}
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <article
              v-for="item in cat.items"
              :key="item.id"
              class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:border-brand-steel/50 transition-colors"
            >
              <div>
                <div v-if="item.image" class="bg-slate-100 border-b border-slate-200 overflow-hidden">
                  <img
                    :src="item.image"
                    :alt="pick(item.title)"
                    :width="item.width"
                    :height="item.height"
                    loading="lazy"
                    decoding="async"
                    class="w-full aspect-[4/3] object-cover"
                  />
                </div>
                <div
                  v-else
                  class="aspect-[4/3] bg-brand-navy/5 border-b border-slate-200 flex flex-col items-center justify-center p-6 text-center"
                >
                  <div class="w-12 h-12 rounded-full bg-brand-steel/10 text-brand-steel flex items-center justify-center mb-3">
                    <Icon name="wrench" size-class="w-6 h-6" />
                  </div>
                  <span class="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    {{ t('services.noPhotoLabel') }}
                  </span>
                </div>

                <div class="p-5">
                  <h4 class="text-base sm:text-lg font-bold text-brand-navy">
                    {{ pick(item.title) }}
                  </h4>
                  <p class="mt-2 text-sm text-slate-600 leading-relaxed">
                    {{ pick(item.desc) }}
                  </p>
                </div>
              </div>

              <div class="px-5 pb-5 pt-1">
                <ContactButton
                  :href="waLink(primaryPhone.intl, itemWaMessage(pick(item.title)))"
                  variant="whatsapp"
                  size="md"
                  class="w-full"
                >
                  {{ t('services.inquireWa') }}
                </ContactButton>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { serviceCategories } from '../data/services';
import { company } from '../data/company';
import { useI18n } from '../i18n';
import { waLink } from '../utils/contact';
import ContactButton from './ContactButton.vue';
import Icon from './Icon.vue';

const { t, pick } = useI18n();
const primaryPhone = company.phones[0];
const activeCategory = ref('all');

const visibleCategories = computed(() =>
  activeCategory.value === 'all'
    ? serviceCategories
    : serviceCategories.filter((c) => c.id === activeCategory.value)
);

function itemWaMessage(itemName) {
  return t('services.waTemplate').replace('{item}', itemName);
}
</script>
