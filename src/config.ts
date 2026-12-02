import type { BadgeId, CategoryId, Product, Settings } from './types';
import { hashString } from './lib/utils';

/* ─────────────────────────────────────────────────────────────
   Store information (from the Google Maps listing)
   ───────────────────────────────────────────────────────────── */
export const STORE = {
  name: 'حبيب الزوالي',
  fullName: 'حبيب الزوالي',
  type: 'متجر ملابس وأحذية رجالية',
  city: 'برج بوعريريج',
  cityLatin: 'Bordj Bou Arreridj',
  country: 'الجزائر',
  plusCode: '3QF8+VPQ',
  address: '3QF8+VPQ، برج بوعريريج، الجزائر',
  lat: 36.07471,
  lng: 4.76686,
  rating: 4.3,
  reviewsCount: 21,
} as const;

const placeQuery = encodeURIComponent(`${STORE.plusCode} ${STORE.cityLatin}`);
const nameQuery = encodeURIComponent(`${STORE.fullName} ${STORE.cityLatin}`);

export const LINKS = {
  maps: `https://www.google.com/maps/search/?api=1&query=${placeQuery}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${STORE.lat},${STORE.lng}`,
  embed: `https://maps.google.com/maps?q=${STORE.lat},${STORE.lng}&z=17&hl=ar&output=embed`,
  reviews: `https://www.google.com/maps/search/?api=1&query=${nameQuery}`,
};

/* ─────────────────────────────────────────────────────────────
   Default owner settings — the owner can change all of these
   from the "صاحب المحل" dashboard → الإعدادات.
   ───────────────────────────────────────────────────────────── */
export const DEFAULT_PASSWORD = 'zouali34';
export const DEFAULT_PHONE = '0555 00 00 00';
export const DEFAULT_PASSWORD_HASH = hashString(DEFAULT_PASSWORD);

export const DEFAULT_SETTINGS: Settings = {
  phone: DEFAULT_PHONE,
  whatsapp: '',
  hoursWeek: 'السبت – الخميس: 09:00 – 20:00',
  hoursFriday: 'الجمعة: 14:00 – 20:00',
  facebook:
    'https://www.facebook.com/p/%D8%AD%D8%A8%D9%8A%D8%A8-%D8%A7%D9%84%D8%B2%D9%88%D8%A7%D9%84%D9%8A-100075931434603/',
  instagram: 'https://www.instagram.com/hbib_zawali34/',
  passwordHash: DEFAULT_PASSWORD_HASH,
};

export const CATEGORIES: { id: CategoryId; label: string; defaultName: string }[] = [
  { id: 'clothing', label: 'ملابس', defaultName: 'قطعة ملابس جديدة' },
  { id: 'shoes', label: 'أحذية', defaultName: 'حذاء رجالي جديد' },
  { id: 'accessories', label: 'إكسسوارات', defaultName: 'إكسسوار جديد' },
];

export const categoryLabel = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)?.label ?? '';
export const categoryDefaultName = (id: CategoryId) =>
  CATEGORIES.find((c) => c.id === id)?.defaultName ?? 'منتج جديد';

export const BADGES: { id: BadgeId; label: string }[] = [
  { id: '', label: 'بدون' },
  { id: 'new', label: 'جديد' },
  { id: 'sale', label: 'تخفيض' },
  { id: 'best', label: 'الأكثر طلبًا' },
];

export const badgeLabel = (id?: BadgeId) => (id ? BADGES.find((b) => b.id === id)?.label ?? '' : '');

const BASE_TIME = 1735689600000;

/** Sample products shown until the owner adds real photos (they can be edited or deleted). */
export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'default-suit',
    name: 'بدلة كلاسيكية رمادية',
    category: 'clothing',
    image: 'asset:p-suit',
    badge: 'new',
    description: 'بدلة رسمية بقصّة أنيقة وقماش فاخر، تمنحك حضورًا راقيًا في العمل والمناسبات.',
    createdAt: BASE_TIME - 1,
  },
  {
    id: 'default-oxford',
    name: 'حذاء أكسفورد جلد أسود',
    category: 'shoes',
    image: 'asset:p-oxford',
    badge: 'best',
    description: 'حذاء رسمي من الجلد اللامع بتفاصيل دقيقة، الرفيق المثالي للبدلة.',
    createdAt: BASE_TIME - 2,
  },
  {
    id: 'default-coat',
    name: 'معطف صوفي أسود طويل',
    category: 'clothing',
    image: 'asset:p-coat',
    badge: '',
    description: 'معطف شتوي من الصوف بخطوط نظيفة يضيف لمسة فخامة لكل إطلالة.',
    createdAt: BASE_TIME - 3,
  },
  {
    id: 'default-sneakers',
    name: 'حذاء رياضي جلدي أبيض',
    category: 'shoes',
    image: 'asset:p-sneakers',
    badge: 'new',
    description: 'تصميم بسيط وعصري من الجلد، يناسب الإطلالات اليومية والكاجوال.',
    createdAt: BASE_TIME - 4,
  },
  {
    id: 'default-knit',
    name: 'كنزة صوفية بسحّاب',
    category: 'clothing',
    image: 'asset:p-knit',
    badge: '',
    description: 'كنزة ناعمة ودافئة بلون بيج هادئ، أنيقة مع القميص أو بمفردها.',
    createdAt: BASE_TIME - 5,
  },
  {
    id: 'default-boots',
    name: 'بوت تشيلسي شامواه',
    category: 'shoes',
    image: 'asset:p-boots',
    badge: '',
    description: 'بوت أنيق من الشامواه البني، مريح وعملي لأيام الخريف والشتاء.',
    createdAt: BASE_TIME - 6,
  },
];

/** Real positive reviews from the Google Maps listing (originally written in Arabic). */
export const REVIEWS = [
  { name: 'Basset Merikhi', meta: 'مراجعة واحدة', text: 'استقبال جيد ومعاملة لطيفة.' },
  { name: 'Mouatssem Aboudjarad', meta: 'مراجعتان · 3 صور', text: 'ربي يبارك في تجارة ورد وأصحابه، أحسن ناس.' },
];
