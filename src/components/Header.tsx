import { useEffect, useState } from 'react';
import { LayoutDashboard, Lock, MapPin, Menu, Phone, Star, X } from 'lucide-react';
import Logo from './Logo';
import { useStore } from '../context/StoreContext';
import { STORE } from '../config';
import { telHref } from '../lib/utils';
import { useScrolled } from '../hooks/useUI';

const NAV = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'about', label: 'من نحن' },
  { id: 'collection', label: 'المجموعة' },
  { id: 'reviews', label: 'آراء العملاء' },
  { id: 'contact', label: 'اتصل بنا' },
];

export default function Header() {
  const { settings, isOwner, openOwner } = useStore();
  const scrolled = useScrolled(40);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener('resize', close);
    return () => window.removeEventListener('resize', close);
  }, []);

  const tel = telHref(settings.phone);
  const solid = scrolled || menuOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top info bar — phone always visible */}
      <div
        className={`overflow-hidden bg-ivory text-ink transition-[max-height] duration-500 ease-out ${scrolled ? 'max-h-0' : 'max-h-12'}`}
      >
        <div className="container-x flex h-10 items-center justify-between gap-4 text-[13px]">
          <a href={tel} className="flex items-center gap-2 font-medium transition-colors hover:text-gold-700">
            <Phone className="size-3.5" />
            <span className="hidden sm:inline">هاتف المحل:</span>
            <span dir="ltr" className="font-bold tracking-wide">
              {settings.phone}
            </span>
          </a>
          <span className="hidden items-center gap-1.5 text-ink/65 md:flex">
            <MapPin className="size-3.5" />
            <span>
              <span dir="ltr">{STORE.plusCode}</span>، {STORE.city}، {STORE.country}
            </span>
          </span>
          <span className="flex items-center gap-1.5">
            <Star className="size-3.5 fill-gold-600 text-gold-600" />
            <b>{STORE.rating}</b>
            <span className="text-ink/60">
              <span className="hidden sm:inline">على Google · </span>({STORE.reviewsCount} تقييمًا)
            </span>
          </span>
        </div>
      </div>

      {/* Main navigation */}
      <div
        className={`transition-all duration-500 ${solid ? 'border-b border-white/5 bg-ink/90 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl' : 'border-b border-transparent bg-gradient-to-b from-ink/80 to-transparent'}`}
      >
        <nav className="container-x flex h-[72px] items-center justify-between gap-4" aria-label="القائمة الرئيسية">
          <Logo />

          <ul className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={`group relative py-2 text-[15px] transition-colors duration-300 ${active === n.id ? 'text-ivory' : 'text-ivory/60 hover:text-ivory'}`}
                >
                  {n.label}
                  <span
                    className={`absolute -bottom-0.5 right-0 h-px bg-gold-400 transition-all duration-500 ${active === n.id ? 'w-full' : 'w-0 group-hover:w-full'}`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href={tel} className="btn btn-sm btn-gold-outline hidden md:inline-flex">
              <Phone />
              <span dir="ltr" className="font-bold tracking-wide">
                {settings.phone}
              </span>
            </a>
            <button
              type="button"
              onClick={() => openOwner()}
              className={`btn btn-sm ${isOwner ? 'btn-gold' : 'btn-ghost'}`}
              title="خاص بصاحب المحل: إضافة صور الملابس والأحذية"
            >
              {isOwner ? <LayoutDashboard /> : <Lock />}
              <span className="hidden sm:inline">{isOwner ? 'لوحة التحكم' : 'صاحب المحل'}</span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="icon-btn lg:hidden"
              aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          className={`overflow-hidden transition-[max-height] duration-500 ease-out lg:hidden ${menuOpen ? 'max-h-[85vh]' : 'max-h-0'}`}
        >
          <div className="container-x pb-8 pt-2">
            <ul className="divide-y divide-white/5 border-y border-white/5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between py-4 font-display text-lg ${active === n.id ? 'text-gold-300' : 'text-ivory/80'}`}
                  >
                    {n.label}
                    <span className="h-px w-6 bg-current opacity-40" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3">
              <a href={tel} className="btn btn-light w-full">
                <Phone /> اتصل بنا:
                <span dir="ltr" className="font-bold">
                  {settings.phone}
                </span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openOwner();
                }}
                className="btn btn-ghost w-full"
              >
                {isOwner ? <LayoutDashboard /> : <Lock />}
                {isOwner ? 'لوحة التحكم' : 'دخول صاحب المحل'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
