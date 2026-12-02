import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Download, HardDrive, Info, KeyRound, Phone, Save, Upload } from 'lucide-react';
import type { Settings } from '../../types';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import { isValidProduct, storageEstimate } from '../../lib/db';
import { arabicCount, hashString, normalizeUrl, PRODUCT_FORMS } from '../../lib/utils';

type ContactForm = Pick<Settings, 'phone' | 'whatsapp' | 'hoursWeek' | 'hoursFriday' | 'facebook' | 'instagram'>;
const CONTACT_KEYS: (keyof ContactForm)[] = ['phone', 'whatsapp', 'hoursWeek', 'hoursFriday', 'facebook', 'instagram'];

const pickContact = (s: Settings): ContactForm => ({
  phone: s.phone,
  whatsapp: s.whatsapp,
  hoursWeek: s.hoursWeek,
  hoursFriday: s.hoursFriday,
  facebook: s.facebook,
  instagram: s.instagram,
});

const formatBytes = (b: number) =>
  b >= 1024 ** 3 ? `${(b / 1024 ** 3).toFixed(1)} GB` : `${(b / 1024 ** 2).toFixed(1)} MB`;

const card = 'border border-white/10 bg-ink-800/60 p-6 sm:p-8';

export default function SettingsPanel() {
  const { settings, updateSettings, products, replaceProducts } = useStore();
  const toast = useToast();
  const [form, setForm] = useState<ContactForm>(() => pickContact(settings));
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [storage, setStorage] = useState<{ usage: number; quota: number } | null>(null);
  const importRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    storageEstimate().then(setStorage);
  }, [products.length]);

  const bind = (key: keyof ContactForm) => ({
    value: form[key],
    onChange: (e: ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  const saveContact = (e: FormEvent) => {
    e.preventDefault();
    if (form.phone.replace(/\D/g, '').length < 8) {
      toast('يرجى إدخال رقم هاتف صحيح', 'error');
      return;
    }
    if (form.whatsapp.trim() && form.whatsapp.replace(/\D/g, '').length < 8) {
      toast('رقم واتساب غير صحيح', 'error');
      return;
    }
    const next: ContactForm = {
      phone: form.phone.trim(),
      whatsapp: form.whatsapp.trim(),
      hoursWeek: form.hoursWeek.trim(),
      hoursFriday: form.hoursFriday.trim(),
      facebook: normalizeUrl(form.facebook),
      instagram: normalizeUrl(form.instagram),
    };
    updateSettings(next);
    setForm(next);
    toast('تم حفظ معلومات التواصل وتحديثها في الموقع', 'success');
  };

  const changePassword = (e: FormEvent) => {
    e.preventDefault();
    if (hashString(pw.current) !== settings.passwordHash) {
      toast('كلمة المرور الحالية غير صحيحة', 'error');
      return;
    }
    if (pw.next.length < 4) {
      toast('كلمة المرور الجديدة يجب أن تتكون من 4 أحرف على الأقل', 'error');
      return;
    }
    if (pw.next !== pw.confirm) {
      toast('كلمتا المرور غير متطابقتين', 'error');
      return;
    }
    updateSettings({ passwordHash: hashString(pw.next) });
    setPw({ current: '', next: '', confirm: '' });
    toast('تم تغيير كلمة المرور بنجاح', 'success');
  };

  const exportBackup = () => {
    const data = {
      app: 'habib-zouali',
      version: 1,
      exportedAt: new Date().toISOString(),
      settings: pickContact(settings),
      products,
    };
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `habib-zouali-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast('تم تنزيل النسخة الاحتياطية', 'success');
  };

  const importBackup = async (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data || !Array.isArray(data.products)) throw new Error('invalid');
      const list = (data.products as unknown[]).filter(isValidProduct);
      await replaceProducts(list);
      if (data.settings && typeof data.settings === 'object') {
        const patch: Partial<ContactForm> = {};
        CONTACT_KEYS.forEach((k) => {
          if (typeof data.settings[k] === 'string') patch[k] = data.settings[k];
        });
        updateSettings(patch);
        setForm((f) => ({ ...f, ...patch }));
      }
      toast(`تمت استعادة ${arabicCount(list.length, PRODUCT_FORMS)} من النسخة الاحتياطية`, 'success');
    } catch {
      toast('ملف النسخة الاحتياطية غير صالح', 'error');
    }
  };

  const percent = storage && storage.quota ? Math.min(100, (storage.usage / storage.quota) * 100) : 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
      {/* Contact info */}
      <form onSubmit={saveContact} className={card}>
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-gold-400/15 text-gold-300">
            <Phone className="size-5" />
          </span>
          <div>
            <h3 className="font-display text-xl text-ivory">معلومات التواصل</h3>
            <p className="text-sm text-ivory/50">تظهر مباشرة في كل أقسام الموقع.</p>
          </div>
        </div>

        <div className="mt-7 grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="set-phone">
                رقم هاتف المحل *
              </label>
              <input id="set-phone" dir="ltr" inputMode="tel" className="input text-right" placeholder="0555 12 34 56" {...bind('phone')} />
            </div>
            <div>
              <label className="label" htmlFor="set-wa">
                رقم واتساب <span className="text-ivory/35">(إن كان مختلفًا)</span>
              </label>
              <input id="set-wa" dir="ltr" inputMode="tel" className="input text-right" placeholder="نفس رقم الهاتف" {...bind('whatsapp')} />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="set-hours">
              أوقات العمل (أيام الأسبوع)
            </label>
            <input id="set-hours" className="input" {...bind('hoursWeek')} />
          </div>
          <div>
            <label className="label" htmlFor="set-friday">
              أوقات العمل (الجمعة / ملاحظة)
            </label>
            <input id="set-friday" className="input" {...bind('hoursFriday')} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="set-fb">
                رابط فيسبوك <span className="text-ivory/35">(اختياري)</span>
              </label>
              <input id="set-fb" dir="ltr" className="input text-right" placeholder="facebook.com/…" {...bind('facebook')} />
            </div>
            <div>
              <label className="label" htmlFor="set-ig">
                رابط إنستغرام <span className="text-ivory/35">(اختياري)</span>
              </label>
              <input id="set-ig" dir="ltr" className="input text-right" placeholder="instagram.com/…" {...bind('instagram')} />
            </div>
          </div>
        </div>

        <button type="submit" className="btn btn-gold mt-8 w-full sm:w-auto">
          <Save /> حفظ معلومات التواصل
        </button>
      </form>

      <div className="grid content-start gap-8">
        {/* Password */}
        <form onSubmit={changePassword} className={card}>
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-gold-400/15 text-gold-300">
              <KeyRound className="size-5" />
            </span>
            <h3 className="font-display text-xl text-ivory">تغيير كلمة المرور</h3>
          </div>
          <div className="mt-6 grid gap-4">
            <input
              type="password"
              autoComplete="current-password"
              className="input"
              placeholder="كلمة المرور الحالية"
              value={pw.current}
              onChange={(e) => setPw((p) => ({ ...p, current: e.target.value }))}
            />
            <input
              type="password"
              autoComplete="new-password"
              className="input"
              placeholder="كلمة المرور الجديدة"
              value={pw.next}
              onChange={(e) => setPw((p) => ({ ...p, next: e.target.value }))}
            />
            <input
              type="password"
              autoComplete="new-password"
              className="input"
              placeholder="تأكيد كلمة المرور الجديدة"
              value={pw.confirm}
              onChange={(e) => setPw((p) => ({ ...p, confirm: e.target.value }))}
            />
          </div>
          <button type="submit" className="btn btn-ghost mt-6 w-full">
            تحديث كلمة المرور
          </button>
        </form>

        {/* Backup & storage */}
        <div className={card}>
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-gold-400/15 text-gold-300">
              <HardDrive className="size-5" />
            </span>
            <h3 className="font-display text-xl text-ivory">النسخ الاحتياطي والتخزين</h3>
          </div>

          {storage && (
            <div className="mt-6">
              <div className="flex justify-between text-xs text-ivory/50">
                <span>المساحة المستخدمة</span>
                <span dir="ltr">
                  {formatBytes(storage.usage)} / {formatBytes(storage.quota)}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gold-400" style={{ width: `${Math.max(2, percent)}%` }} />
              </div>
            </div>
          )}

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button type="button" onClick={exportBackup} className="btn btn-sm btn-ghost w-full">
              <Download /> تنزيل نسخة
            </button>
            <button type="button" onClick={() => importRef.current?.click()} className="btn btn-sm btn-ghost w-full">
              <Upload /> استعادة نسخة
            </button>
            <input
              ref={importRef}
              type="file"
              accept="application/json,.json"
              tabIndex={-1}
              className="sr-only"
              onChange={(e) => {
                importBackup(e.target.files);
                e.target.value = '';
              }}
            />
          </div>

          <div className="mt-6 flex gap-3 border-t border-white/10 pt-6 text-sm leading-loose text-ivory/60">
            <Info className="mt-1.5 size-4 shrink-0 text-gold-300" />
            <p>
              تُحفَظ الصور والإعدادات حاليًا داخل متصفح هذا الجهاز. لتظهر التحديثات لجميع الزوار على كل الأجهزة يجب ربط
              الموقع بقاعدة بيانات سحابية (مثل Firebase). ننصح بتنزيل نسخة احتياطية بشكل دوري.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
