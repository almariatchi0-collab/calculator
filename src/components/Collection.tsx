import { useEffect, useMemo, useState } from 'react';
import { ImagePlus, PackageOpen } from 'lucide-react';
import type { Filter } from '../types';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../config';
import ProductCard from './ProductCard';
import Lightbox from './Lightbox';
import Reveal from './ui/Reveal';
import SectionLabel from './ui/SectionLabel';

const PAGE = 8;

interface CollectionProps {
  filter: Filter;
  setFilter: (f: Filter) => void;
}

export default function Collection({ filter, setFilter }: CollectionProps) {
  const { products, loading, isOwner, openOwner } = useStore();
  const [limit, setLimit] = useState(PAGE);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const tabs = useMemo(() => {
    const present = new Set(products.map((p) => p.category));
    return [
      { id: 'all' as Filter, label: 'الكل', count: products.length },
      ...CATEGORIES.filter((c) => c.id !== 'accessories' || present.has('accessories')).map((c) => ({
        id: c.id as Filter,
        label: c.label,
        count: products.filter((p) => p.category === c.id).length,
      })),
    ];
  }, [products]);

  const list = useMemo(
    () => (filter === 'all' ? products : products.filter((p) => p.category === filter)),
    [products, filter],
  );

  useEffect(() => {
    setLimit(PAGE);
  }, [filter]);

  const shown = list.slice(0, limit);

  return (
    <section id="collection" className="bg-ivory py-24 text-ink sm:py-32">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <SectionLabel center>المعرض</SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-4xl font-semibold sm:text-5xl">أحدث التشكيلات</h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-xl leading-loose text-ink/60">
              اضغط على أي قطعة لمشاهدة التفاصيل، ثم تواصل معنا للاستفسار عن الأسعار والمقاسات المتوفرة.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              aria-pressed={filter === t.id}
              className={`h-11 rounded-full border px-6 text-[15px] transition-all duration-500 ${filter === t.id ? 'border-ink bg-ink text-ivory' : 'border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink'}`}
            >
              {t.label}
              <span className={`ms-1.5 text-xs ${filter === t.id ? 'text-gold-300' : 'text-ink/40'}`}>{t.count}</span>
            </button>
          ))}
          {isOwner && (
            <button
              type="button"
              onClick={() => openOwner('add')}
              className="ms-1 inline-flex h-11 items-center gap-2 rounded-full bg-gold-400 px-6 text-[15px] font-medium text-ink transition hover:bg-gold-300"
            >
              <ImagePlus className="size-[18px]" /> إضافة منتجات
            </button>
          )}
        </div>

        <div className="mt-14">
          {loading ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i}>
                  <div className="aspect-[4/5] animate-pulse bg-ink/[0.06]" />
                  <div className="mt-4 h-4 w-2/3 animate-pulse bg-ink/[0.06]" />
                  <div className="mt-2 h-3 w-1/3 animate-pulse bg-ink/[0.06]" />
                </div>
              ))}
            </div>
          ) : shown.length === 0 ? (
            <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
              <PackageOpen className="size-12 text-ink/25" strokeWidth={1.2} />
              <p className="mt-5 font-display text-2xl">لا توجد منتجات هنا حاليًا</p>
              <p className="mt-2 leading-relaxed text-ink/55">
                تشكيلة جديدة قادمة قريبًا — تواصلوا معنا للاستفسار عن المتوفر في المحل.
              </p>
              {isOwner && (
                <button type="button" onClick={() => openOwner('add')} className="btn btn-dark mt-6">
                  <ImagePlus /> أضف أول منتج
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
              {shown.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} onOpen={() => setOpenIndex(i)} />
              ))}
            </div>
          )}
        </div>

        {!loading && list.length > limit && (
          <div className="mt-14 flex justify-center">
            <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn btn-outline-dark">
              عرض المزيد ({list.length - limit})
            </button>
          </div>
        )}
      </div>

      {openIndex !== null && list[openIndex] && (
        <Lightbox items={list} index={openIndex} onIndex={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </section>
  );
}
