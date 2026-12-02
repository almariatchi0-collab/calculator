import { useRef, useState, type FormEvent } from 'react';
import { ImagePlus, LoaderCircle, Save, X } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import { categoryDefaultName } from '../../config';
import { compressImage } from '../../lib/image';
import { useEscape, useLockBody } from '../../hooks/useUI';
import ProductFields, { type ProductDraft } from './ProductFields';
import ProductImage from '../ui/ProductImage';

interface EditProductModalProps {
  product: Product;
  onClose: () => void;
}

export default function EditProductModal({ product, onClose }: EditProductModalProps) {
  const { updateProduct } = useStore();
  const toast = useToast();
  const [draft, setDraft] = useState<ProductDraft>({
    name: product.name,
    category: product.category,
    price: product.price ?? '',
    sizes: product.sizes ?? '',
    badge: product.badge ?? '',
    description: product.description ?? '',
  });
  const [image, setImage] = useState(product.image);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useLockBody(true);
  useEscape(onClose);

  const replaceImage = async (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      setImage(await compressImage(file));
    } catch {
      toast('تعذّر قراءة الصورة — جرّب صورة بصيغة JPG أو PNG', 'error');
    } finally {
      setBusy(false);
    }
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await updateProduct({
        ...product,
        name: draft.name.trim() || categoryDefaultName(draft.category),
        category: draft.category,
        price: draft.price.trim(),
        sizes: draft.sizes.trim(),
        badge: draft.badge,
        description: draft.description.trim(),
        image,
      });
      toast('تم حفظ التعديلات', 'success');
      onClose();
    } catch {
      toast('تعذّر حفظ التعديلات', 'error');
      setBusy(false);
    }
  };

  return (
    <div
      className="fade-in fixed inset-0 z-[90] overflow-y-auto bg-ink/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="تعديل المنتج"
    >
      <div className="flex min-h-full items-center justify-center p-4">
        <form
          onSubmit={save}
          onClick={(e) => e.stopPropagation()}
          className="modal-in relative w-full max-w-3xl border border-white/10 bg-ink-800 p-6 sm:p-8"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-2xl text-ivory">تعديل المنتج</h3>
            <button type="button" onClick={onClose} className="icon-btn size-10" aria-label="إغلاق">
              <X className="size-5" />
            </button>
          </div>

          <div className="mt-6 grid gap-8 md:grid-cols-[220px_1fr]">
            <div>
              <div className="relative aspect-[4/5] overflow-hidden bg-ivory-200">
                <ProductImage src={image} alt={draft.name} className="h-full w-full object-cover" />
                {busy && (
                  <div className="absolute inset-0 grid place-items-center bg-ink/60">
                    <LoaderCircle className="size-6 animate-spin text-ivory" />
                  </div>
                )}
              </div>
              <button type="button" onClick={() => fileRef.current?.click()} className="btn btn-sm btn-ghost mt-3 w-full">
                <ImagePlus /> تغيير الصورة
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                tabIndex={-1}
                className="sr-only"
                onChange={(e) => {
                  replaceImage(e.target.files);
                  e.target.value = '';
                }}
              />
            </div>
            <ProductFields draft={draft} onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))} idPrefix="edit" />
          </div>

          <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-white/10 pt-6">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              إلغاء
            </button>
            <button type="submit" disabled={busy} className="btn btn-gold">
              <Save /> حفظ التعديلات
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
