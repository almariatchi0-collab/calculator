import { useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, Check, Download, ImagePlus, Lock, LogOut, Package, Pencil, Plus, Save, Settings, Trash2, Upload, X } from 'lucide-react';
import type { Product, StoreSettings } from '../types';
import { formatPrice } from '../data';

interface Props {
  products: Product[];
  settings: StoreSettings;
  onSave: (product: Product) => boolean;
  onDelete: (id: string) => void;
  onSettings: (settings: StoreSettings) => boolean;
  onToast: (message: string) => void;
}

const emptyForm = { name: '', category: 'clothing' as 'clothing' | 'shoes', kind: '', price: '', oldPrice: '', sizes: 'S, M, L, XL', description: '', image: '', badge: '', isNew: false };

export default function OwnerPanel({ products, settings, onSave, onDelete, onSettings, onToast }: Props) {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [tab, setTab] = useState<'products' | 'settings'>('products');
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [draftSettings, setDraftSettings] = useState(settings);
  const fileRef = useRef<HTMLInputElement>(null);

  const login = (e: FormEvent) => { e.preventDefault(); if (pin === settings.pin) { setUnlocked(true); setPinError(false); } else setPinError(true); };
  const startAdd = () => { setEditing(null); setForm(emptyForm); setShowForm(true); setError(''); };
  const startEdit = (p: Product) => { setEditing(p.id); setForm({ name: p.name, category: p.category, kind: p.kind, price: String(p.price), oldPrice: p.oldPrice ? String(p.oldPrice) : '', sizes: p.sizes.join(', '), description: p.description, image: p.image, badge: p.badge || '', isNew: !!p.isNew }); setShowForm(true); setError(''); };
  const upload = (file?: File) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { setError('يرجى اختيار صورة بصيغة JPG أو PNG أو WebP.'); return; }
    if (file.size > 8 * 1024 * 1024) { setError('حجم الصورة كبير. الحد الأقصى 8 ميغابايت.'); return; }
    setUploading(true); setError('');
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement('canvas');
        const ratio = Math.min(1, 1000 / Math.max(image.width, image.height));
        canvas.width = image.width * ratio; canvas.height = image.height * ratio;
        const ctx = canvas.getContext('2d');
        if (ctx) { ctx.fillStyle = '#eeeeee'; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.drawImage(image, 0, 0, canvas.width, canvas.height); setForm(f => ({ ...f, image: canvas.toDataURL('image/jpeg', .8) })); }
        setUploading(false);
      };
      image.onerror = () => { setError('تعذر قراءة الصورة. جرّب صورة أخرى.'); setUploading(false); };
      image.src = String(reader.result);
    };
    reader.onerror = () => { setError('تعذر رفع الصورة. يرجى المحاولة مجدداً.'); setUploading(false); };
    reader.readAsDataURL(file);
  };
  const submitProduct = (e: FormEvent) => {
    e.preventDefault(); setError('');
    if (!form.image) { setError('أضف صورة للمنتج أولاً.'); return; }
    if (!form.name.trim() || Number(form.price) <= 0) { setError('يرجى إدخال اسم المنتج وسعر صحيح.'); return; }
    const sizes = form.sizes.split(',').map(s => s.trim()).filter(Boolean);
    if (!sizes.length) { setError('أضف مقاساً واحداً على الأقل، مفصولاً بفاصلة.'); return; }
    const product: Product = { id: editing || `custom-${Date.now()}`, name: form.name.trim(), category: form.category, kind: form.kind || (form.category === 'clothing' ? 'ملابس رجالية' : 'أحذية رجالية'), price: Number(form.price), oldPrice: Number(form.oldPrice) || undefined, sizes, description: form.description || 'قطعة مختارة بعناية من حبيب الزوالي. تواصل معنا لمعرفة المقاسات والتوفر.', image: form.image, badge: form.badge || (form.isNew ? 'جديد' : undefined), isNew: form.isNew };
    if (onSave(product)) { setShowForm(false); setEditing(null); setForm(emptyForm); }
  };
  const saveSettings = (e: FormEvent) => {
    e.preventDefault(); setError('');
    let phone = draftSettings.phone.replace(/[\s-]/g, '');
    if (phone.startsWith('+213')) phone = `0${phone.slice(4)}`;
    if (!/^0[567]\d{8}$/.test(phone)) { setError('يرجى إدخال رقم جزائري صحيح من 10 أرقام، مثل 0551573054.'); return; }
    if (!/^\d{4,8}$/.test(draftSettings.pin)) { setError('رمز الدخول يجب أن يتكون من 4 إلى 8 أرقام.'); return; }
    if (!draftSettings.instagram.startsWith('https://')) { setError('يرجى إدخال رابط إنستغرام صحيح يبدأ بـ https://.'); return; }
    if (!draftSettings.facebook.startsWith('https://')) { setError('يرجى إدخال رابط فيسبوك صحيح يبدأ بـ https://.'); return; }
    onSettings({ ...draftSettings, phone });
  };
  const exportData = () => {
    const blob = new Blob([JSON.stringify({ products, settings }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'habib-zawali-backup.json'; a.click(); URL.revokeObjectURL(url); onToast('تم تنزيل نسخة احتياطية من بيانات المتجر');
  };

  if (!unlocked) return <div className="owner-login"><span className="login-icon"><Lock size={29} strokeWidth={1.4} /></span><h3>مساحة صاحب المحل</h3><p>أضف صور منتجاتك، وحدّث الأسعار ومعلومات التواصل.</p><form onSubmit={login}><label htmlFor="owner-pin">رمز الدخول</label><input id="owner-pin" type="password" inputMode="numeric" autoComplete="current-password" value={pin} onChange={e => { setPin(e.target.value); setPinError(false); }} placeholder="أدخل الرمز" maxLength={8} required /><button className="button button-light" type="submit">دخول لوحة المالك <ArrowLeft size={17} /></button>{pinError && <p className="field-error">الرمز غير صحيح. يرجى المحاولة مجدداً.</p>}</form>{settings.pin === '1234' && <small>رمز الدخول الافتراضي: <b dir="ltr">1234</b><br />يمكنك تغييره من إعدادات المتجر.</small>}<p className="local-note">لوحة محلية لإدارة المحتوى في هذا المتصفح.</p></div>;

  return <div className="owner-panel"><div className="owner-top"><div className="owner-tabs"><button className={tab === 'products' ? 'active' : ''} onClick={() => { setTab('products'); setError(''); }}><Package size={16} /> المنتجات ({products.length})</button><button className={tab === 'settings' ? 'active' : ''} onClick={() => { setTab('settings'); setError(''); }}><Settings size={16} /> معلومات المتجر</button></div><button className="icon-button" onClick={() => { setUnlocked(false); setPin(''); }} aria-label="تسجيل الخروج"><LogOut size={18} /></button></div>
    {tab === 'products' && <>{!showForm ? <><div className="owner-section-heading"><div><h3>تشكيلتك، بطريقتك.</h3><p>أضف صور الملابس والأحذية وحدث تفاصيلها.</p></div><button className="button button-light button-small" onClick={startAdd}><Plus size={16} /> إضافة منتج</button></div><div className="owner-product-list">{products.map(p => <div className="owner-product" key={p.id}><img src={p.image} alt={p.name} /><div><strong>{p.name}</strong><span>{p.category === 'clothing' ? 'ملابس' : 'أحذية'} · {formatPrice(p.price)} دج</span></div>{deleteId === p.id ? <div className="delete-confirm"><button onClick={() => { onDelete(p.id); setDeleteId(null); }}>تأكيد الحذف</button><button onClick={() => setDeleteId(null)}>إلغاء</button></div> : <div className="owner-product-actions"><button className="icon-button" onClick={() => startEdit(p)} aria-label={`تعديل ${p.name}`}><Pencil size={16} /></button><button className="icon-button" onClick={() => setDeleteId(p.id)} aria-label={`حذف ${p.name}`}><Trash2 size={16} /></button></div>}</div>)}</div>{products.length === 0 && <div className="empty-state"><Package size={35} /><h3>ابدأ بتشكيلتك الأولى</h3><p>أضف منتجاً وصورة ليظهر للزوار.</p></div>}<button className="backup-button" onClick={exportData}><Download size={15} /> تنزيل نسخة احتياطية</button></> : <form className="owner-form" onSubmit={submitProduct}><div className="form-title"><h3>{editing ? 'تعديل المنتج' : 'إضافة منتج جديد'}</h3><button type="button" className="icon-button" onClick={() => setShowForm(false)} aria-label="إلغاء إضافة المنتج"><X size={19} /></button></div><div className="upload-area" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); upload(e.dataTransfer.files[0]); }}><input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={e => upload(e.target.files?.[0])} hidden /><button type="button" onClick={() => fileRef.current?.click()}>{form.image ? <img src={form.image} alt="معاينة صورة المنتج" /> : <ImagePlus size={32} strokeWidth={1.3} />}<strong>{uploading ? 'جارٍ تجهيز الصورة…' : form.image ? 'تغيير الصورة' : 'اضغط لرفع صورة المنتج'}</strong><span>أو اسحب الصورة هنا · JPG, PNG, WebP · حتى 8 MB</span></button></div><div className="form-grid"><label>اسم المنتج<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="مثال: هودي أسود — Essential" required /></label><label>التصنيف<select value={form.category} onChange={e => setForm({ ...form, category: e.target.value as 'clothing' | 'shoes', sizes: e.target.value === 'shoes' ? '40, 41, 42, 43, 44' : 'S, M, L, XL' })}><option value="clothing">ملابس رجالية</option><option value="shoes">أحذية رجالية</option></select></label><label>السعر (دج)<input type="number" min="1" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required /></label><label>السعر السابق (اختياري)<input type="number" min="1" value={form.oldPrice} onChange={e => setForm({ ...form, oldPrice: e.target.value })} /></label><label>نوع المنتج<input value={form.kind} onChange={e => setForm({ ...form, kind: e.target.value })} placeholder="هودي / ستريت وير" /></label><label>المقاسات (افصل بفاصلة)<input value={form.sizes} onChange={e => setForm({ ...form, sizes: e.target.value })} dir="ltr" required /></label><label className="full-width">وصف المنتج<textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} placeholder="أضف تفاصيل القطعة والخامة والقصة..." /></label><label>شارة المنتج<select value={form.badge} onChange={e => setForm({ ...form, badge: e.target.value })}><option value="">بدون شارة</option><option value="جديد">جديد</option><option value="الأكثر طلباً">الأكثر طلباً</option><option value="اختيارنا لك">اختيارنا لك</option></select></label><label className="checkbox-label"><input type="checkbox" checked={form.isNew} onChange={e => setForm({ ...form, isNew: e.target.checked })} /> يظهر ضمن «وصل حديثاً»</label></div>{error && <p className="field-error">{error}</p>}<button className="button button-light" type="submit" disabled={uploading}><Upload size={17} /> {editing ? 'حفظ التعديلات' : 'نشر المنتج'}</button></form>}</>}
    {tab === 'settings' && <form className="owner-form settings-form" onSubmit={saveSettings}><h3>معلومات التواصل</h3><p>تظهر هذه المعلومات لجميع زوار الموقع في هذا المتصفح.</p><label>رقم هاتف المحل<input value={draftSettings.phone} onChange={e => setDraftSettings({ ...draftSettings, phone: e.target.value })} dir="ltr" required /></label><label>عنوان المحل<textarea value={draftSettings.address} onChange={e => setDraftSettings({ ...draftSettings, address: e.target.value })} rows={2} required /></label><label>رابط إنستغرام<input type="url" value={draftSettings.instagram} onChange={e => setDraftSettings({ ...draftSettings, instagram: e.target.value })} dir="ltr" required /></label><label>رابط صفحة فيسبوك<input type="url" value={draftSettings.facebook} onChange={e => setDraftSettings({ ...draftSettings, facebook: e.target.value })} dir="ltr" placeholder="https://www.facebook.com/اسم-صفحتك" required /></label><label>رمز دخول لوحة المالك<input type="password" value={draftSettings.pin} onChange={e => setDraftSettings({ ...draftSettings, pin: e.target.value })} dir="ltr" minLength={4} maxLength={8} required /></label>{error && <p className="field-error">{error}</p>}<button className="button button-light" type="submit"><Save size={17} /> حفظ معلومات المتجر</button><span className="saved-note"><Check size={14} /> تُحفظ التعديلات تلقائياً في المتصفح.</span></form>}
    <p className="local-note">تُحفظ الصور والإعدادات محلياً في هذا المتصفح. لنشر التعديلات لجميع الزوار عبر الأجهزة، يلزم ربط الموقع بخادم.</p>
  </div>;
}
