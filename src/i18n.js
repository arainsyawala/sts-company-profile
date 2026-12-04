import { ref } from 'vue';
import id from './locales/id';
import en from './locales/en';

const dictionaries = { id, en };

const saved = typeof window !== 'undefined' ? localStorage.getItem('lang') : null;
const initial = saved === 'en' ? 'en' : 'id';

export const locale = ref(initial);

if (typeof document !== 'undefined') {
  document.documentElement.lang = initial;
}

export function setLocale(next) {
  if (next !== 'id' && next !== 'en') return;
  locale.value = next;
  if (typeof window !== 'undefined') {
    localStorage.setItem('lang', next);
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next;
  }
}

export function useI18n() {
  function t(path) {
    const parts = path.split('.');
    let cur = dictionaries[locale.value];
    for (const p of parts) {
      if (cur == null) return path;
      cur = cur[p];
    }
    return cur ?? path;
  }

  function pick(localizedObj) {
    if (!localizedObj || typeof localizedObj !== 'object') return localizedObj;
    return localizedObj[locale.value] ?? localizedObj.id ?? '';
  }

  return { locale, setLocale, t, pick };
}
