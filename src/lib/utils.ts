import { PRODUCT_ASSETS } from '../images';

/** Small non-cryptographic hash (cyrb53 variant) used to avoid storing the password in plain text. */
export function hashString(input: string): string {
  const str = `hz34::${input}::zouali`;
  let h1 = 0xdeadbeef ^ str.length;
  let h2 = 0x41c6ce57 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

/** Converts a local Algerian number (05xx…) to the international WhatsApp format (2135xx…). */
export function waNumber(phone: string) {
  let digits = phone.replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.startsWith('0')) digits = `213${digits.slice(1)}`;
  return digits;
}

export function waLink(phone: string, message?: string) {
  const base = `https://wa.me/${waNumber(phone)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function resolveImage(src: string) {
  if (src.startsWith('asset:')) return PRODUCT_ASSETS[src.slice(6)] ?? '';
  return src;
}

export function formatPrice(price?: string) {
  const value = (price ?? '').trim();
  if (!value) return '';
  if (/^\d+$/.test(value)) {
    const n = Number(value);
    if (n > 0) return `${new Intl.NumberFormat('fr-FR').format(n)} دج`;
    return '';
  }
  return value;
}

export function normalizeUrl(url: string) {
  const value = url.trim();
  if (!value) return '';
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

interface CountForms {
  one: string;
  two: string;
  few: string;
  many: string;
}

/** Arabic number agreement: 1 / 2 / 3-10 / 11+ */
export function arabicCount(n: number, forms: CountForms) {
  if (n === 1) return forms.one;
  if (n === 2) return forms.two;
  if (n >= 3 && n <= 10) return `${n} ${forms.few}`;
  return `${n} ${forms.many}`;
}

export const PRODUCT_FORMS: CountForms = { one: 'منتج واحد', two: 'منتجين', few: 'منتجات', many: 'منتجًا' };
export const IMAGE_FORMS: CountForms = { one: 'صورة واحدة', two: 'صورتين', few: 'صور', many: 'صورة' };
export const PIECE_FORMS: CountForms = { one: 'قطعة واحدة', two: 'قطعتان', few: 'قطع', many: 'قطعة' };

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall back below */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
