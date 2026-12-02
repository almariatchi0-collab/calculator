import { ArrowLeft, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { IMAGES } from '../images';
import { LINKS, STORE } from '../config';
import { telHref } from '../lib/utils';
import Stars from './ui/Stars';

export default function Hero() {
  const { settings } = useStore();

  return (
    <section id="home" className="grain relative isolate min-h-[100svh] overflow-hidden bg-ink">
      <img
        src={IMAGES.hero}
        alt="رجل أنيق يرتدي بدلة رسمية فاخرة"
        fetchPriority="high"
        className="hero-zoom absolute inset-0 -z-10 h-full w-full object-cover object-[22%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-l from-ink via-ink/80 to-ink/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/50" />
      <div className="absolute inset-0 -z-10 bg-ink/40 sm:hidden" />
      <span
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -bottom-10 left-0 -z-10 select-none font-latin text-[14rem] leading-none lining-nums sm:text-[22rem] lg:text-[28rem]"
      >
        DZ
      </span>

      <div className="container-x relative z-10 flex min-h-[100svh] flex-col justify-center pb-28 pt-40">
        <div className="max-w-2xl">
          <div className="hero-in flex items-center gap-4 text-gold-300" style={{ animationDelay: '150ms' }}>
            <span className="h-px w-12 bg-gold-400/70" />
            <span className="text-sm tracking-wide sm:text-[15px]">متجر ملابس وأحذية رجالية · {STORE.country}</span>
          </div>

          <p
            className="hero-in mt-6 font-latin text-xs tracking-[0.5em] text-ivory/45 sm:text-sm"
            style={{ animationDelay: '250ms' }}
          >
            <span dir="ltr">MAISON DE MODE HOMME</span>
          </p>

          <h1
            className="hero-in mt-4 font-display text-[2.75rem] font-semibold leading-[1.3] text-ivory sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '350ms' }}
          >
            أناقة الرجل
            <br />
            <span className="text-gold-gradient">تبدأ من هنا</span>
          </h1>

          <p
            className="hero-in mt-6 max-w-xl text-base leading-loose text-ivory/70 sm:text-lg"
            style={{ animationDelay: '500ms' }}
          >
            في <strong className="font-medium text-ivory">حبيب الزوالي</strong> ننتقي لك أرقى الملابس والأحذية الرجالية
            بعناية — جودة تليق بك، وأسعار في متناول الجميع.
          </p>

          <div className="hero-in mt-10 flex flex-wrap gap-3 sm:gap-4" style={{ animationDelay: '650ms' }}>
            <a href="#collection" className="btn btn-lg btn-light">
              تصفّح المجموعة <ArrowLeft />
            </a>
            <a href={telHref(settings.phone)} className="btn btn-lg btn-gold-outline">
              <Phone /> اتصل الآن
              <span dir="ltr" className="font-bold tracking-wide">
                {settings.phone}
              </span>
            </a>
          </div>

          <div
            className="hero-in mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-ivory/65"
            style={{ animationDelay: '800ms' }}
          >
            <a
              href={LINKS.reviews}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 transition-colors hover:text-ivory"
            >
              <Stars value={STORE.rating} size={15} />
              <b className="text-ivory">{STORE.rating}</b>
              <span>· {STORE.reviewsCount} تقييمًا على Google</span>
            </a>
            <span className="hidden h-4 w-px bg-white/15 sm:block" />
            <a
              href={LINKS.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-ivory"
            >
              <MapPin className="size-4 text-gold-400" />
              <span dir="ltr">{STORE.plusCode}</span>
              <span>· {STORE.city}</span>
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="انتقل إلى قسم من نحن"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-xs text-ivory/45 transition-colors hover:text-gold-300 sm:flex"
      >
        <span className="tracking-widest">اكتشف</span>
        <span className="scroll-line" />
      </a>
    </section>
  );
}
