import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Phone, X } from 'lucide-react';
import type { Product } from '../types';
import { badgeLabel, categoryLabel } from '../config';
import { formatPrice, scrollToId } from '../lib/utils';
import { useEscape, useLockBody } from '../hooks/useUI';
import ProductImage from './ui/ProductImage';

interface LightboxProps {
  items: Product[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}

export default function Lightbox({ items, index, onIndex, onClose }: LightboxProps) {
  const total = items.length;
  const p = items[index];

  useLockBody(true);
  useEscape(onClose);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (total < 2) return;
      if (e.key === 'ArrowLeft') onIndex((index + 1) % total);
      if (e.key === 'ArrowRight') onIndex((index - 1 + total) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, total, onIndex]);

  if (!p) return null;

  const next = () => onIndex((index + 1) % total);
  const prev = () => onIndex((index - 1 + total) % total);
  const contactUs = () => {
    onClose();
    window.setTimeout(() => scrollToId('contact'), 60);
  };
  const price = formatPrice(p.price);
  const badge = badgeLabel(p.badge);

  return (
    <div
      className="fade-in fixed inset-0 z-[70] overflow-y-auto bg-ink/95 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={p.name}
      onClick={onClose}
    >
      <div className="flex min-h-full items-center justify-center p-3 sm:p-8">
        <div
          key={p.id}
          className="modal-in relative grid w-full max-w-5xl overflow-hidden border border-white/10 bg-ink-800 md:grid-cols-[1.1fr_1fr]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative bg-ivory-200">
            <ProductImage
              src={p.image}
              alt={p.name}
              className="h-[56vh] w-full object-contain md:h-[80vh] md:max-h-[720px]"
            />
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="المنتج السابق"
                  className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ink/70 text-ivory backdrop-blur transition hover:bg-ink"
                >
                  <ChevronRight className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="المنتج التالي"
                  className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ink/70 text-ivory backdrop-blur transition hover:bg-ink"
                >
                  <ChevronLeft className="size-5" />
                </button>
              </>
            )}
          </div>

          <div className="flex flex-col p-6 sm:p-10">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-gold-300">{categoryLabel(p.category)}</span>
                {badge && (
                  <span className="border border-gold-400/40 px-2.5 py-0.5 text-[11px] text-gold-200">{badge}</span>
                )}
              </div>
              <button type="button" onClick={onClose} className="icon-btn -mt-1 size-10" aria-label="إغلاق">
                <X className="size-5" />
              </button>
            </div>

            <h3 className="mt-4 font-display text-3xl font-semibold leading-snug text-ivory sm:text-4xl">{p.name}</h3>
            <p className={`mt-4 ${price ? 'text-2xl font-semibold text-ivory' : 'text-lg text-ivory/60'}`}>
              {price || 'السعر عند الاستفسار'}
            </p>

            <div className="my-7 h-px bg-white/10" />

            {p.sizes && (
              <div className="mb-5">
                <p className="text-xs tracking-wide text-ivory/45">المقاسات المتوفرة</p>
                <p className="mt-1.5 text-ivory/90">{p.sizes}</p>
              </div>
            )}
            {p.description && <p className="leading-loose text-ivory/70">{p.description}</p>}

            <div className="mt-auto pt-10">
              <button type="button" onClick={contactUs} className="btn btn-light w-full">
                <Phone /> تواصل معنا
              </button>
            </div>

            {total > 1 && (
              <p className="mt-5 text-center font-latin text-sm tracking-widest text-ivory/35 lining-nums" dir="ltr">
                {index + 1} / {total}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
