import { Check, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { IMAGES } from '../images';
import { STORE } from '../config';
import { telHref } from '../lib/utils';
import Reveal from './ui/Reveal';
import SectionLabel from './ui/SectionLabel';
import Stars from './ui/Stars';

const POINTS = ['تشكيلة متجددة باستمرار', 'جودة مختارة بعناية', 'استقبال طيب ومعاملة لطيفة', 'أسعار تناسب الجميع'];

const STATS: { value: string; label: string; arabic?: boolean }[] = [
  { value: String(STORE.rating), label: 'تقييمنا على Google' },
  { value: String(STORE.reviewsCount), label: 'مراجعة من زبائننا' },
  { value: 'الجزائر', label: 'محلاتنا في عدة ولايات', arabic: true },
];

export default function About() {
  const { settings } = useStore();

  return (
    <section id="about" className="relative overflow-hidden bg-ivory py-24 text-ink sm:py-32">
      <div className="container-x grid items-center gap-20 lg:grid-cols-2 lg:gap-24">
        {/* Text */}
        <div>
          <Reveal>
            <SectionLabel>من نحن</SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.35] sm:text-5xl">
              الأناقة الحقيقية
              <br />
              حقٌّ لكل رجل
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-7 text-lg leading-loose text-ink/75">
              اسمنا <strong className="font-semibold text-ink">«حبيب الزوالي»</strong> ليس مجرد اسم، بل وعدٌ نلتزم به كل
              يوم: أن نقدّم لكل رجل ملابس وأحذية بجودة عالية وتصاميم راقية، وبأسعار مدروسة تناسب الجميع.
            </p>
            <p className="mt-4 leading-loose text-ink/65">
              في محلاتنا المنتشرة عبر عدة ولايات من الجزائر، نختار لكم تشكيلة متجددة من البدلات والقمصان والجاكيتات والسراويل والأحذية — لتجدوا كل
              ما تحتاجونه لإطلالة متكاملة في مكان واحد، مع استقبال طيب ومعاملة لطيفة يشهد بها زبائننا.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[15px]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-gold-300">
                    <Check className="size-3.5" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 grid grid-cols-3 border-y border-ink/10 py-6">
              {STATS.map((s, i) => (
                <div key={s.label} className={`px-2 text-center ${i > 0 ? 'border-s border-ink/10' : ''}`}>
                  <p
                    className={
                      s.arabic
                        ? 'font-display text-3xl font-semibold text-ink sm:text-4xl'
                        : 'font-latin text-4xl font-semibold text-ink lining-nums sm:text-5xl'
                    }
                  >
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-ink/55 sm:text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#contact" className="btn btn-dark">
                زورونا في المحل
              </a>
              <a href={telHref(settings.phone)} className="btn btn-outline-dark">
                <Phone />
                <span dir="ltr" className="font-bold tracking-wide">
                  {settings.phone}
                </span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Image */}
        <Reveal delay={150}>
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -left-4 -top-4 bottom-10 right-10 border border-gold-600/40 sm:-left-6 sm:-top-6" />
            <div className="relative overflow-hidden">
              <img
                src={IMAGES.store}
                alt="تصميم داخلي فاخر لمحل ملابس وأحذية رجالية"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition duration-[1.6s] ease-out hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-8 right-5 bg-ink p-6 text-ivory shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] sm:-right-8 sm:p-7">
              <div className="flex items-center gap-4">
                <span className="font-latin text-5xl font-semibold leading-none text-gold-300 lining-nums">
                  {STORE.rating}
                </span>
                <div>
                  <Stars value={STORE.rating} size={14} />
                  <p className="mt-1.5 text-xs text-ivory/60">{STORE.reviewsCount} تقييمًا على Google</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
