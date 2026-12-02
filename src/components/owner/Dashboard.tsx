import { Eye, ImagePlus, LayoutGrid, LogOut, Settings2, ShieldCheck, TriangleAlert, X, type LucideIcon } from 'lucide-react';
import type { OwnerTab } from '../../types';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import { DEFAULT_PASSWORD_HASH, DEFAULT_PHONE } from '../../config';
import { useLockBody } from '../../hooks/useUI';
import AddProductForm from './AddProductForm';
import ProductManager from './ProductManager';
import SettingsPanel from './SettingsPanel';

export default function Dashboard() {
  const { closeDashboard, dashboardTab, setDashboardTab, logout, products, settings } = useStore();
  const toast = useToast();
  useLockBody(true);

  const tabs: { id: OwnerTab; label: string; icon: LucideIcon }[] = [
    { id: 'add', label: 'إضافة صور', icon: ImagePlus },
    { id: 'manage', label: `المنتجات (${products.length})`, icon: LayoutGrid },
    { id: 'settings', label: 'الإعدادات', icon: Settings2 },
  ];

  const warnings: string[] = [];
  if (settings.phone === DEFAULT_PHONE)
    warnings.push('رقم الهاتف المعروض حاليًا رقم تجريبي — أدخل رقم المحل الحقيقي ليظهر لجميع الزوار.');
  if (settings.passwordHash === DEFAULT_PASSWORD_HASH)
    warnings.push('أنت تستخدم كلمة المرور الافتراضية — يُنصح بتغييرها لحماية لوحة التحكم.');

  return (
    <div
      className="fade-in fixed inset-0 z-[80] overflow-y-auto bg-ink"
      role="dialog"
      aria-modal="true"
      aria-label="لوحة تحكم صاحب المحل"
    >
      <div className="sticky top-0 z-10 border-b border-white/10 bg-ink/90 backdrop-blur-xl">
        <div className="container-x flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold-400/50 text-gold-300">
              <ShieldCheck className="size-5" />
            </span>
            <div>
              <p className="font-display text-lg text-ivory sm:text-xl">لوحة تحكم صاحب المحل</p>
              <p className="text-xs text-ivory/50">حبيب الزوالي</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={closeDashboard} className="btn btn-sm btn-ghost">
              <Eye />
              <span className="hidden sm:inline">عرض الموقع</span>
            </button>
            <button
              type="button"
              onClick={() => {
                logout();
                toast('تم تسجيل الخروج', 'info');
              }}
              className="btn btn-sm btn-ghost"
            >
              <LogOut />
              <span className="hidden sm:inline">خروج</span>
            </button>
            <button type="button" onClick={closeDashboard} className="icon-btn" aria-label="إغلاق لوحة التحكم">
              <X className="size-5" />
            </button>
          </div>
        </div>
        <div className="container-x no-scrollbar flex gap-2 overflow-x-auto pb-3">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setDashboardTab(t.id)}
              aria-pressed={dashboardTab === t.id}
              className={`flex h-11 shrink-0 items-center gap-2 rounded-[3px] px-5 text-sm transition duration-300 ${dashboardTab === t.id ? 'bg-ivory font-semibold text-ink' : 'text-ivory/65 hover:bg-white/5 hover:text-ivory'}`}
            >
              <t.icon className="size-4" /> {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="container-x py-10">
        {warnings.length > 0 && dashboardTab !== 'settings' && (
          <div className="mb-10 flex flex-col gap-4 border border-gold-400/40 bg-gold-400/[0.07] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-3">
              <TriangleAlert className="mt-0.5 size-5 shrink-0 text-gold-300" />
              <ul className="grid gap-1 text-sm leading-relaxed text-gold-100">
                {warnings.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
            <button type="button" onClick={() => setDashboardTab('settings')} className="btn btn-sm btn-gold shrink-0">
              فتح الإعدادات
            </button>
          </div>
        )}

        {dashboardTab === 'add' && <AddProductForm />}
        {dashboardTab === 'manage' && <ProductManager />}
        {dashboardTab === 'settings' && <SettingsPanel />}
      </div>
    </div>
  );
}
