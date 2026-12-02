import { useMemo, useState } from 'react';
import { ImagePlus, Pencil, RotateCcw, Search, Trash2, TriangleAlert } from 'lucide-react';
import type { Filter, Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import { badgeLabel, CATEGORIES, categoryLabel } from '../../config';
import { formatPrice } from '../../lib/utils';
import ProductImage from '../ui/ProductImage';
import EditProductModal from './EditProductModal';

export default function ProductManager() {
  const { products, deleteProduct, restoreDefaults, deleteAll, setDashboardTab } = useStore();
  const toast = useToast();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<Filter>('all');
  const [editing, setEditing] = useState<Product | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [confirmAll, setConfirmAll] = useState(false);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (cat === 'all' || p.category === cat) &&
        (!q || p.name.toLowerCase().includes(q) || (p.description ?? '').toLowerCase().includes(q)),
    );
  }, [products, query, cat]);

  const remove = async (id: string) => {
    try {
      await deleteProduct(id);
      toast('تم حذف المنتج من المعرض', 'success');
    } catch {
      toast('تعذّر حذف المنتج', 'error');
    }
    setConfirmId(null);
  };

  const restore = async () => {
    try {
      await restoreDefaults();
      toast('تمت استعادة المنتجات التجريبية', 'success');
    } catch {
      toast('تعذّرت الاستعادة', 'error');
    }
  };

  const removeAllNow = async () => {
    try {
      await deleteAll();
      toast('تم حذف جميع المنتجات', 'success');
    } catch {
      toast('تعذّر حذف المنتجات', 'error');
    }
    setConfirmAll(false);
  };

  const filters: { id: Filter; label: string }[] = [{ id: 'all', label: 'الكل' }, ...CATEGORIES];

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-2xl text-ivory">إدارة المنتجات</h3>
          <p className="mt-1 text-sm text-ivory/55">إجمالي المنتجات في المعرض: {products.length}</p>
        </div>
        <button type="button" onClick={() => setDashboardTab('add')} className="btn btn-gold">
          <ImagePlus /> إضافة صور جديدة
        </button>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute inset-y-0 start-4 my-auto size-4 text-ivory/40" />
          <input
            className="input ps-11"
            placeholder="ابحث باسم المنتج…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {filters.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`h-12 shrink-0 rounded-[3px] border px-5 text-sm transition duration-300 ${cat === c.id ? 'border-ivory bg-ivory text-ink' : 'border-white/10 text-ivory/65 hover:border-white/30'}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <div className="mt-10 border border-dashed border-white/10 py-16 text-center text-ivory/50">
          لا توجد منتجات مطابقة.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {list.map((p) => (
            <div key={p.id} className="relative overflow-hidden border border-white/10 bg-ink-800">
              <div className="relative aspect-[4/5] bg-ivory-200">
                <ProductImage src={p.image} alt={p.name} className="h-full w-full object-cover" />
                {p.badge && (
                  <span className="absolute right-2 top-2 bg-ink px-2 py-0.5 text-[10px] text-ivory">
                    {badgeLabel(p.badge)}
                  </span>
                )}
              </div>
              <div className="p-3">
                <p className="truncate text-sm font-medium text-ivory">{p.name}</p>
                <p className="mt-0.5 truncate text-xs text-ivory/45">
                  {categoryLabel(p.category)} · {formatPrice(p.price) || 'بدون سعر'}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(p)}
                    className="flex h-9 items-center justify-center gap-1.5 rounded-[3px] border border-white/10 text-xs text-ivory/80 transition hover:border-gold-400/60 hover:text-gold-200"
                  >
                    <Pencil className="size-3.5" /> تعديل
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmId(p.id)}
                    className="flex h-9 items-center justify-center gap-1.5 rounded-[3px] border border-white/10 text-xs text-ivory/80 transition hover:border-red-400/60 hover:text-red-300"
                  >
                    <Trash2 className="size-3.5" /> حذف
                  </button>
                </div>
              </div>

              {confirmId === p.id && (
                <div className="fade-in absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/90 p-4 text-center backdrop-blur-sm">
                  <TriangleAlert className="size-7 text-red-300" />
                  <p className="text-sm text-ivory">حذف هذا المنتج نهائيًا؟</p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => remove(p.id)}
                      className="h-9 rounded-[3px] bg-red-500/90 px-4 text-xs font-semibold text-white transition hover:bg-red-500"
                    >
                      نعم، احذف
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmId(null)}
                      className="h-9 rounded-[3px] border border-white/15 px-4 text-xs text-ivory/80 transition hover:bg-white/5"
                    >
                      إلغاء
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ivory/45">أدوات إضافية</p>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={restore} className="btn btn-sm btn-ghost">
            <RotateCcw /> استعادة المنتجات التجريبية
          </button>
          {confirmAll ? (
            <div className="fade-in flex items-center gap-2">
              <span className="text-sm text-red-300">متأكد؟</span>
              <button
                type="button"
                onClick={removeAllNow}
                className="btn btn-sm bg-red-500/90 text-white hover:bg-red-500"
              >
                نعم، احذف الكل
              </button>
              <button type="button" onClick={() => setConfirmAll(false)} className="btn btn-sm btn-ghost">
                إلغاء
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmAll(true)}
              className="btn btn-sm border border-red-400/30 text-red-300 hover:bg-red-500/10"
            >
              <Trash2 /> حذف كل المنتجات
            </button>
          )}
        </div>
      </div>

      {editing && <EditProductModal product={editing} onClose={() => setEditing(null)} />}
    </div>
  );
}
