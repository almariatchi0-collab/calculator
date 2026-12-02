import type { BadgeId, CategoryId } from '../../types';
import { BADGES, CATEGORIES } from '../../config';

export interface ProductDraft {
  name: string;
  category: CategoryId;
  price: string;
  sizes: string;
  badge: BadgeId;
  description: string;
}

export const emptyDraft = (): ProductDraft => ({
  name: '',
  category: 'clothing',
  price: '',
  sizes: '',
  badge: 'new',
  description: '',
});

interface ProductFieldsProps {
  draft: ProductDraft;
  onChange: (patch: Partial<ProductDraft>) => void;
  idPrefix: string;
}

const Optional = () => <span className="text-ivory/35"> (اختياري)</span>;

export default function ProductFields({ draft, onChange, idPrefix }: ProductFieldsProps) {
  const id = (name: string) => `${idPrefix}-${name}`;

  return (
    <div className="grid gap-5">
      <div>
        <span className="label">الفئة</span>
        <div className="grid grid-cols-3 gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onChange({ category: c.id })}
              aria-pressed={draft.category === c.id}
              className={`h-12 rounded-[3px] border text-[15px] transition duration-300 ${draft.category === c.id ? 'border-gold-400 bg-gold-400 font-semibold text-ink' : 'border-white/10 text-ivory/70 hover:border-white/30 hover:text-ivory'}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="label" htmlFor={id('name')}>
          اسم المنتج
          <Optional />
        </label>
        <input
          id={id('name')}
          className="input"
          value={draft.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="مثال: بدلة كلاسيكية سوداء"
          maxLength={80}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor={id('price')}>
            السعر بالدينار
            <Optional />
          </label>
          <div className="relative">
            <input
              id={id('price')}
              className="input pe-12"
              inputMode="numeric"
              value={draft.price}
              onChange={(e) => onChange({ price: e.target.value.replace(/[^\d]/g, '') })}
              placeholder="مثال: 4500"
              maxLength={9}
            />
            <span className="pointer-events-none absolute inset-y-0 end-0 grid place-items-center px-4 text-sm text-ivory/40">
              دج
            </span>
          </div>
        </div>
        <div>
          <label className="label" htmlFor={id('sizes')}>
            المقاسات المتوفرة
            <Optional />
          </label>
          <input
            id={id('sizes')}
            className="input"
            value={draft.sizes}
            onChange={(e) => onChange({ sizes: e.target.value })}
            placeholder="مثال: M – L – XL أو 40 – 44"
            maxLength={60}
          />
        </div>
      </div>

      <div>
        <span className="label">شارة مميزة</span>
        <div className="flex flex-wrap gap-2">
          {BADGES.map((b) => (
            <button
              key={b.id || 'none'}
              type="button"
              onClick={() => onChange({ badge: b.id })}
              aria-pressed={draft.badge === b.id}
              className={`h-10 rounded-full border px-5 text-sm transition duration-300 ${draft.badge === b.id ? 'border-ivory bg-ivory text-ink' : 'border-white/10 text-ivory/65 hover:border-white/30 hover:text-ivory'}`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="label" htmlFor={id('description')}>
          وصف قصير
          <Optional />
        </label>
        <textarea
          id={id('description')}
          rows={3}
          className="input resize-none leading-relaxed"
          value={draft.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="مثال: قماش فاخر، قصّة عصرية، متوفر بعدة ألوان…"
          maxLength={300}
        />
      </div>
    </div>
  );
}
