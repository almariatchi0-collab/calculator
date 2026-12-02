import { Clock, Copy, MapPin, Navigation, Phone, Share2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useToast } from '../context/ToastContext';
import { LINKS, STORE } from '../config';
import { copyText, telHref, waLink } from '../lib/utils';
import { FacebookIcon, WhatsAppIcon } from './ui/Icons';
import Reveal from './ui/Reveal';
import SectionLabel from './ui/SectionLabel';

export default function Contact() {
  const { settings, whatsappNumber } = useStore();
  const toast = useToast();

  const copy = async (text: string, message: string) => {
    if (await copyText(text)) toast(message, 'success');
    else toast('تعذّر النسخ، يرجى النسخ يدويًا', 'error');
  };

  const share = async () => {
    const text = `محل حبيب الزوالي للملابس والأحذية الرجالية — ${STORE.address} — الهاتف: ${settings.phone}`;
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'حبيب الزوالي', text, url });
      } catch {
        /* user cancelled */
      }
      return;
    }
    copy(`${text}\n${url}`, 'تم نسخ معلومات المحل، يمكنك مشاركتها الآن');
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <SectionLabel onDark>تواصل معنا</SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.35] text-ivory sm:text-5xl">
              زورونا في المحل
              <br />
              أو اتصلوا بنا مباشرة
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-lg leading-loose text-ivory/60">
              يسعدنا استقبالكم والإجابة عن جميع استفساراتكم حول المقاسات والأسعار والتشكيلات الجديدة.
            </p>
          </Reveal>

          {/* Big, clear phone number */}
          <Reveal delay={220}>
            <div className="relative mt-10 overflow-hidden border border-gold-400/30 bg-gradient-to-bl from-gold-400/[0.08] via-transparent to-transparent p-7 sm:p-9">
              <p className="flex items-center gap-2 text-sm text-gold-300">
                <Phone className="size-4" /> رقم هاتف المحل
              </p>
              <a
                href={telHref(settings.phone)}
                dir="ltr"
                className="mt-3 block text-right text-4xl font-extrabold tracking-wider text-ivory transition-colors hover:text-gold-200 sm:text-5xl"
              >
                {settings.phone}
              </a>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={telHref(settings.phone)} className="btn btn-light">
                  <Phone /> اتصل الآن
                </a>
                <a
                  href={waLink(whatsappNumber, 'السلام عليكم، أتواصل معكم من خلال موقع حبيب الزوالي.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <WhatsAppIcon /> واتساب
                </a>
                {settings.facebook && (
                  <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    <FacebookIcon /> تابعنا على فيسبوك
                  </a>
                )}
                <button type="button" onClick={() => copy(settings.phone, 'تم نسخ رقم الهاتف')} className="btn btn-ghost">
                  <Copy /> نسخ الرقم
                </button>
              </div>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Reveal delay={260}>
              <div className="h-full border border-white/10 p-6">
                <div className="flex items-center gap-3 text-gold-300">
                  <MapPin className="size-5" />
                  <span className="text-sm">العنوان</span>
                </div>
                <p className="mt-3 leading-relaxed text-ivory/85">
                  <span dir="ltr">{STORE.plusCode}</span>، {STORE.city}، {STORE.country}
                </p>
                <button
                  type="button"
                  onClick={() => copy(`${STORE.plusCode}, ${STORE.cityLatin}`, 'تم نسخ رمز الموقع')}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm text-ivory/50 transition hover:text-gold-200"
                >
                  <Copy className="size-3.5" /> نسخ رمز الموقع
                </button>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <div className="h-full border border-white/10 p-6">
                <div className="flex items-center gap-3 text-gold-300">
                  <Clock className="size-5" />
                  <span className="text-sm">أوقات العمل</span>
                </div>
                <p className="mt-3 leading-relaxed text-ivory/85">{settings.hoursWeek}</p>
                {settings.hoursFriday && <p className="mt-1 leading-relaxed text-ivory/60">{settings.hoursFriday}</p>}
              </div>
            </Reveal>
          </div>

          <Reveal delay={380}>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={LINKS.directions} target="_blank" rel="noopener noreferrer" className="btn btn-gold-outline">
                <Navigation /> احصل على الاتجاهات
              </a>
              <button type="button" onClick={share} className="btn btn-ghost">
                <Share2 /> مشاركة المحل
              </button>
            </div>
          </Reveal>
        </div>

        {/* Map */}
        <Reveal delay={200} className="h-full">
          <div className="relative h-full min-h-[440px] overflow-hidden border border-white/10">
            <iframe
              title="موقع محل حبيب الزوالي على خرائط Google"
              src={LINKS.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="map-dark absolute inset-0 h-full w-full border-0"
            />
            <a
              href={LINKS.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 flex max-w-[calc(100%-2rem)] items-center gap-4 border border-white/10 bg-ink/90 p-4 pe-6 backdrop-blur transition hover:border-gold-400/50"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-400 text-ink">
                <MapPin className="size-5" />
              </span>
              <span>
                <span className="block font-display text-lg text-ivory">حبيب الزوالي</span>
                <span className="block text-xs text-ivory/55">افتح الموقع في خرائط Google</span>
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
