import { Clock, LayoutDashboard, Lock, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE } from '../config';
import { telHref } from '../lib/utils';
import Logo from './Logo';
import { FacebookIcon, InstagramIcon } from './ui/Icons';

const LINKS_LIST = [
  { href: '#home', label: 'الرئيسية' },
  { href: '#about', label: 'من نحن' },
  { href: '#collection', label: 'المجموعة' },
  { href: '#reviews', label: 'آراء العملاء' },
  { href: '#contact', label: 'اتصل بنا' },
];

export default function Footer() {
  const { settings, isOwner, openOwner } = useStore();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-ink-950 text-ivory/60">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1.2fr] lg:gap-10">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-loose">
            محل ملابس وأحذية رجالية في برج بوعريريج — أناقة راقية بأسعار في متناول الجميع.
          </p>
          {(settings.facebook || settings.instagram) && (
            <div className="mt-6 flex gap-2">
              {settings.facebook && (
                <a href={settings.facebook} target="_blank" rel="noopener noreferrer" aria-label="فيسبوك" className="icon-btn">
                  <FacebookIcon className="size-4" />
                </a>
              )}
              {settings.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="إنستغرام"
                  className="icon-btn"
                >
                  <InstagramIcon className="size-4" />
                </a>
              )}
            </div>
          )}
        </div>

        <div>
          <h4 className="font-display text-lg text-ivory">روابط سريعة</h4>
          <ul className="mt-5 grid gap-3 text-sm">
            {LINKS_LIST.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-gold-200">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-ivory">معلومات التواصل</h4>
          <ul className="mt-5 grid gap-4 text-sm">
            <li>
              <a
                href={telHref(settings.phone)}
                className="flex items-center gap-3 text-lg font-bold text-ivory transition hover:text-gold-200"
              >
                <Phone className="size-4 text-gold-400" />
                <span dir="ltr" className="tracking-wide">
                  {settings.phone}
                </span>
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" />
              <span>
                <span dir="ltr">{STORE.plusCode}</span>، {STORE.city}، {STORE.country}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold-400" />
              <span>
                {settings.hoursWeek}
                {settings.hoursFriday && (
                  <>
                    <br />
                    {settings.hoursFriday}
                  </>
                )}
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-ivory">خاص بصاحب المحل</h4>
          <p className="mt-5 text-sm leading-loose">
            أضف صور الملابس والأحذية الجديدة، وحدّث رقم الهاتف وأوقات العمل بسهولة.
          </p>
          <button type="button" onClick={() => openOwner()} className="btn btn-sm btn-gold-outline mt-5">
            {isOwner ? <LayoutDashboard /> : <Lock />}
            {isOwner ? 'لوحة التحكم' : 'دخول صاحب المحل'}
          </button>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-x flex flex-col items-center gap-2 pb-28 pt-8 text-center text-xs">
          <p>© {year} حبيب الزوالي — جميع الحقوق محفوظة.</p>
          <p dir="ltr" className="font-latin tracking-[0.3em] text-ivory/35">MODE HOMME · ALGÉRIE</p>
        </div>
      </div>
    </footer>
  );
}
