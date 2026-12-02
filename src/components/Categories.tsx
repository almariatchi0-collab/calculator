import { ArrowLeft } from 'lucide-react';
import type { CategoryId } from '../types';
import { useStore } from '../context/StoreContext';
import { IMAGES } from '../images';
import { arabicCount, PIECE_FORMS } from '../lib/utils';
import Reveal from './ui/Reveal';
import SectionLabel from './ui/SectionLabel';

const CATS: { id: CategoryId; title: string; latin: string; subtitle: string; image: string }[] = [
  {
    id: 'clothing',
    title: 'الملابس',
    latin: 'VÊTEMENTS',
    subtitle: 'بدلات · قمصان · جاكيتات · سراويل',
    image: IMAGES.catClothing,
  },
  {
    id: 'shoes',
    title: 'الأحذية',
    latin: 'CHAUSSURES',
    subtitle: 'رسمية · كاجوال · رياضية · بوت',
    image: IMAGES.catShoes,
  },
];

export default function Categories({ onSelect }: { onSelect: (id: CategoryId) => void }) {
  const { products } = useStore();
  const countLabel = (id: CategoryId) => {
    const n = products.filter((p) => p.category === id).length;
    return n ? `${arabicCount(n, PIECE_FORMS)} في المعرض` : 'تشكيلة جديدة قريبًا';
  };

  return (
    <section className="bg-ink py-24 sm:py-32">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <SectionLabel onDark>تسوّق حسب الفئة</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-ivory sm:text-5xl">
              كل ما يحتاجه الرجل الأنيق
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-md leading-loose text-ivory/60">
              من الإطلالة الرسمية إلى الإطلالة اليومية — اختر الفئة واكتشف تشكيلتنا المختارة بعناية.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {CATS.map((c, i) => (
            <Reveal key={c.id} delay={i * 140}>
              <button
                type="button"
                onClick={() => onSelect(c.id)}
                className="group relative block aspect-[4/5] w-full overflow-hidden text-start sm:aspect-[5/4]"
                aria-label={`عرض ${c.title}`}
              >
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-[1.6s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
                <span className="pointer-events-none absolute inset-4 border border-ivory/0 transition-colors duration-700 group-hover:border-ivory/20" />
                <span className="absolute left-7 top-7 font-latin text-xs tracking-[0.45em] text-ivory/55">
                  {c.latin}
                </span>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 sm:p-10">
                  <div>
                    <p className="text-sm text-gold-300">{countLabel(c.id)}</p>
                    <h3 className="mt-2 font-display text-4xl font-semibold text-ivory sm:text-5xl">{c.title}</h3>
                    <p className="mt-2 text-sm text-ivory/65 sm:text-base">{c.subtitle}</p>
                  </div>
                  <span className="grid size-14 shrink-0 place-items-center rounded-full border border-ivory/30 text-ivory transition-all duration-500 group-hover:border-ivory group-hover:bg-ivory group-hover:text-ink">
                    <ArrowLeft className="size-5" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
