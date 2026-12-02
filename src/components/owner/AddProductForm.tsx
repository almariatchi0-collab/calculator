import { useEffect, useRef, useState, type DragEvent, type FormEvent } from 'react';
import { Camera, CircleCheck, CloudUpload, ImagePlus, LoaderCircle, X } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import { categoryDefaultName } from '../../config';
import { compressImage } from '../../lib/image';
import { arabicCount, IMAGE_FORMS, PRODUCT_FORMS, scrollToId, uid } from '../../lib/utils';
import ProductFields, { emptyDraft, type ProductDraft } from './ProductFields';
import ProductImage from '../ui/ProductImage';

interface Pending {
  id: string;
  file: File;
  url: string;
}

const MAX_FILES = 30;

function StepTitle({ n, title, hint }: { n: number; title: string; hint: string }) {
  return (
    <div className="flex gap-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-gold-400/50 font-latin text-lg text-gold-300 lining-nums">
        {n}
      </span>
      <div>
        <h3 className="font-display text-xl text-ivory sm:text-2xl">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ivory/55">{hint}</p>
      </div>
    </div>
  );
}

export default function AddProductForm() {
  const { addProducts, closeDashboard } = useStore();
  const toast = useToast();
  const [items, setItems] = useState<Pending[]>([]);
  const [draft, setDraft] = useState<ProductDraft>(emptyDraft);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [lastAdded, setLastAdded] = useState<Product[]>([]);
  const galleryRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const itemsRef = useRef<Pending[]>([]);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => () => itemsRef.current.forEach((i) => URL.revokeObjectURL(i.url)), []);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList || !fileList.length) return;
    const files = Array.from(fileList).filter(
      (f) => f.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|heic|heif|avif)$/i.test(f.name),
    );
    if (!files.length) {
      toast('الرجاء اختيار ملفات صور فقط', 'error');
      return;
    }
    const room = MAX_FILES - items.length;
    if (room <= 0) {
      toast(`الحد الأقصى ${MAX_FILES} صورة في المرة الواحدة`, 'info');
      return;
    }
    if (files.length > room) toast(`تمت إضافة ${room} فقط — الحد الأقصى ${MAX_FILES} صورة في المرة الواحدة`, 'info');
    const accepted = files.slice(0, room);
    setItems((prev) => [...prev, ...accepted.map((file) => ({ id: uid(), file, url: URL.createObjectURL(file) }))]);
  };

  const removeItem = (id: string) => {
    const item = items.find((p) => p.id === id);
    if (item) URL.revokeObjectURL(item.url);
    setItems((prev) => prev.filter((p) => p.id !== id));
  };

  const clearItems = () => {
    items.forEach((i) => URL.revokeObjectURL(i.url));
    setItems([]);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!items.length) {
      toast('أضف صورة واحدة على الأقل', 'error');
      return;
    }
    setBusy(true);
    setProgress(0);
    try {
      const images: string[] = [];
      for (let i = 0; i < items.length; i++) {
        images.push(await compressImage(items[i].file));
        setProgress(Math.round(((i + 1) / items.length) * 100));
      }
      const name = draft.name.trim() || categoryDefaultName(draft.category);
      const created = await addProducts(
        images.map((image) => ({
          name,
          category: draft.category,
          price: draft.price.trim(),
          sizes: draft.sizes.trim(),
          badge: draft.badge,
          description: draft.description.trim(),
          image,
        })),
      );
      clearItems();
      setDraft((d) => ({ ...emptyDraft(), category: d.category }));
      setLastAdded(created);
      toast(`تمت إضافة ${arabicCount(created.length, PRODUCT_FORMS)} إلى المعرض بنجاح`, 'success');
    } catch (err) {
      console.error(err);
      const quota = err instanceof DOMException && err.name === 'QuotaExceededError';
      toast(
        quota
          ? 'مساحة التخزين ممتلئة — احذف بعض المنتجات القديمة ثم حاول مجددًا'
          : 'تعذّر معالجة إحدى الصور — جرّب صورة بصيغة JPG أو PNG',
        'error',
      );
    } finally {
      setBusy(false);
    }
  };

  const viewOnSite = () => {
    closeDashboard();
    window.setTimeout(() => scrollToId('collection'), 120);
  };

  const openGallery = () => galleryRef.current?.click();

  const submitLabel =
    items.length === 0
      ? 'نشر في المعرض'
      : items.length === 1
        ? 'نشر الصورة في المعرض'
        : `نشر ${arabicCount(items.length, IMAGE_FORMS)} في المعرض`;

  return (
    <form onSubmit={submit} className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      {/* Step 1 — images */}
      <div>
        <StepTitle
          n={1}
          title="اختر صور المنتجات"
          hint="يمكنك اختيار عدة صور مرة واحدة — كل صورة ستظهر كمنتج مستقل في المعرض."
        />

        <div
          role="button"
          tabIndex={0}
          onClick={openGallery}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openGallery();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`mt-6 flex flex-col items-center justify-center border-2 border-dashed px-6 py-12 text-center transition duration-300 ${dragging ? 'border-gold-400 bg-gold-400/10' : 'border-white/15 hover:border-gold-400/60 hover:bg-white/[0.03]'}`}
        >
          <span className="grid size-16 place-items-center rounded-full bg-gold-400/15 text-gold-300">
            <CloudUpload className="size-7" />
          </span>
          <p className="mt-5 font-medium text-ivory">اسحب الصور وأفلتها هنا</p>
          <p className="mt-1 text-sm text-ivory/50">أو اضغط لاختيار الصور من جهازك — JPG، PNG، WEBP</p>
        </div>

        <input
          ref={galleryRef}
          type="file"
          accept="image/*"
          multiple
          tabIndex={-1}
          className="sr-only"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <input
          ref={cameraRef}
          type="file"
          accept="image/*"
          capture="environment"
          tabIndex={-1}
          className="sr-only"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = '';
          }}
        />

        <div className="mt-3 grid grid-cols-2 gap-3">
          <button type="button" onClick={openGallery} className="btn btn-ghost w-full px-3">
            <ImagePlus /> من معرض الصور
          </button>
          <button type="button" onClick={() => cameraRef.current?.click()} className="btn btn-ghost w-full px-3">
            <Camera /> التقاط صورة
          </button>
        </div>

        {items.length > 0 && (
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-ivory/70">
                الصور المختارة: <b className="text-ivory">{items.length}</b>
              </span>
              <button type="button" onClick={clearItems} className="text-ivory/50 transition hover:text-red-300">
                إزالة الكل
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {items.map((it) => (
                <div key={it.id} className="fade-in relative aspect-square overflow-hidden bg-ink-700">
                  <img src={it.url} alt="" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeItem(it.id)}
                    aria-label="إزالة الصورة"
                    className="absolute left-1.5 top-1.5 grid size-7 place-items-center rounded-full bg-ink/80 text-ivory transition hover:bg-red-500"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Step 2 — details */}
      <div>
        <StepTitle
          n={2}
          title="تفاصيل المنتج"
          hint="الفئة مطلوبة وباقي الحقول اختيارية. تُطبَّق نفس التفاصيل على كل الصور المختارة."
        />
        <div className="mt-6">
          <ProductFields draft={draft} onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))} idPrefix="add" />
        </div>

        <button type="submit" disabled={busy} className="btn btn-lg btn-gold mt-8 w-full">
          {busy ? (
            <>
              <LoaderCircle className="animate-spin" /> جاري تجهيز الصور… {progress}%
            </>
          ) : (
            <>
              <CloudUpload /> {submitLabel}
            </>
          )}
        </button>

        {lastAdded.length > 0 && !busy && (
          <div className="fade-in mt-6 border border-gold-400/30 bg-gold-400/[0.06] p-4">
            <div className="flex items-center gap-3">
              <CircleCheck className="size-6 shrink-0 text-gold-300" />
              <p className="flex-1 text-sm text-ivory/85">
                تم نشر {arabicCount(lastAdded.length, PRODUCT_FORMS)} بنجاح وأصبح ظاهرًا في المعرض.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2">
              {lastAdded.slice(0, 5).map((p) => (
                <ProductImage key={p.id} src={p.image} alt={p.name} className="size-12 object-cover" />
              ))}
              <button type="button" onClick={viewOnSite} className="btn btn-sm btn-ghost ms-auto">
                عرض في الموقع
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
