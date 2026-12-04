<template>
  <a
    :href="href"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noopener noreferrer' : undefined"
    :class="[
      'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-colors duration-150 select-none',
      sizeClasses,
      variantClasses,
    ]"
  >
    <Icon v-if="iconName" :name="iconName" size-class="w-4 h-4 shrink-0" />
    <slot />
  </a>
</template>

<script setup>
import { computed } from 'vue';
import Icon from './Icon.vue';

const props = defineProps({
  href: { type: String, required: true },
  variant: {
    type: String,
    default: 'whatsapp',
    validator: (v) => ['whatsapp', 'phone', 'email', 'outline'].includes(v),
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['md', 'lg'].includes(v),
  },
  icon: { type: String, default: '' },
});

const isExternal = computed(() => props.href.startsWith('http'));

const iconName = computed(() => {
  if (props.icon) return props.icon;
  if (props.variant === 'whatsapp') return 'whatsapp';
  if (props.variant === 'phone') return 'phone';
  if (props.variant === 'email') return 'mail';
  return '';
});

const sizeClasses = computed(() =>
  props.size === 'lg'
    ? 'min-h-[48px] px-5 py-3 text-base'
    : 'min-h-[44px] px-4 py-2.5 text-sm'
);

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'whatsapp':
      return 'bg-wa text-white hover:bg-wa-dark active:bg-wa-dark shadow-sm';
    case 'phone':
      return 'bg-brand-steel text-white hover:bg-brand-steel-dark active:bg-brand-steel-dark shadow-sm';
    case 'email':
      return 'bg-brand-navy text-white hover:bg-slate-800 active:bg-slate-900 shadow-sm';
    case 'outline':
    default:
      return 'border border-slate-300 bg-white text-brand-ink hover:bg-slate-50 active:bg-slate-100';
  }
});
</script>
