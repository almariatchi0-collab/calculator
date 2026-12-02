import { Eye, Phone } from 'lucide-react';
import type { Product } from '../types';
import { badgeLabel, categoryLabel } from '../config';
import { formatPrice, scrollToId } from '../lib/utils';
import ProductImage from './ui/ProductImage';
import Reveal from './ui/Reveal';

interface ProductCardProps {
  product: Product;
  index: number;
  onOpen: () => void;
}

export default function ProductCard({ product: p, index, onOpen }: ProductCardProps) {
  const badge = badgeLabel(p.badge);
  const price = formatPrice(p.price);

  return (
    <Reveal delay={(index % 4) * 90}>
      <article className="group">
        <button
          type="button"
          onClick={onOpen}
          className="relative block aspect-[4/5] w-full overflow-hidden bg-ivory-300/60"
          aria-label={`عرض تفاصيل ${p.name}`}
        >
          <ProductImage
            src={p.image}
            alt={p.name}
            className="h-full w-full object-cover transition duration-[1.4s] ease-out group-hover:scale-[1.06]"
          />
          {badge && (
            <span
              className={`absolute right-3 top-3 px-3 py-1 text-[11px] font-medium tracking-wide ${p.badge === 'sale' ? 'bg-gold-400 text-ink' : 'bg-ink text-ivory'}`}
            >
              {badge}
            </span>
          )}
          <span className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-center gap-2 bg-ink/85 py-3 text-sm text-ivory opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <Eye className="size-4" /> عرض التفاصيل
          </span>
        </button>

        <div className="mt-4">
          <p className="text-[11px] font-medium tracking-[0.2em] text-gold-700">{categoryLabel(p.category)}</p>
          <h3 className="mt-1.5 truncate font-display text-base font-semibold sm:text-lg">{p.name}</h3>
          <p className={`mt-1 text-sm ${price ? 'font-semibold text-ink' : 'text-ink/50'}`}>
            {price || 'السعر عند الاستفسار'}
          </p>
          <button
            type="button"
            onClick={() => scrollToId('contact')}
            className="mt-3.5 flex w-full items-center justify-center gap-2 border border-ink/15 py-2.5 text-sm font-medium transition duration-300 hover:border-ink hover:bg-ink hover:text-ivory"
          >
            <Phone className="size-4" /> تواصل معنا
          </button>
        </div>
      </article>
    </Reveal>
  );
}
