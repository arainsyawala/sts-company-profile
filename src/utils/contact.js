import { company } from '../data/company';

export function waLink(intlNumber = company.phones[0].intl, message = '') {
  const base = `https://wa.me/${intlNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telLink(intlNumber = company.phones[0].intl) {
  return `tel:+${intlNumber}`;
}

export function mailtoLink(subject = '') {
  const base = `mailto:${company.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}
