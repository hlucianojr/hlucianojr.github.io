import { en } from './en';
import { es } from './es';
import { siteConfig } from '../config/site';

export type Locale = 'en' | 'es';
export type Dictionary = typeof en;

export const dictionaries: Record<Locale, Dictionary> = { en, es };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang] ?? en;
}

export function localizedPath(path: string, lang: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return clean;
  return clean === '/' ? '/es/' : `/es${clean}`;
}

export function getAlternateUrl(pathname: string, targetLang: Locale): string {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const isCurrentlyEs = normalized === '/es' || normalized.startsWith('/es/');

  if (targetLang === 'es') {
    if (isCurrentlyEs) return normalized === '/es' ? '/es/' : normalized;
    if (normalized.startsWith('/insights/')) return '/es/insights';
    return normalized === '/' ? '/es/' : `/es${normalized}`;
  } else {
    if (!isCurrentlyEs) return normalized;
    const stripped = normalized.replace(/^\/es/, '') || '/';
    if (stripped.startsWith('/insights/')) return '/insights';
    return stripped;
  }
}

export function getBookingHref(lang: Locale, serviceId?: string): string {
  if (siteConfig.contact.bookingUrl) {
    return siteConfig.contact.bookingUrl;
  }
  const base = localizedPath('/contact', lang);
  return serviceId ? `${base}?service=${encodeURIComponent(serviceId)}` : base;
}

export function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}
