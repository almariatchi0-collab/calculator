import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { CircleAlert, CircleCheck, Info } from 'lucide-react';

type ToastType = 'success' | 'error' | 'info';
type ToastFn = (message: string, type?: ToastType) => void;

interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

const ToastContext = createContext<ToastFn>(() => undefined);

let counter = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const toast = useCallback<ToastFn>((message, type = 'success') => {
    const id = ++counter;
    setItems((prev) => [...prev.slice(-2), { id, message, type }]);
    window.setTimeout(() => setItems((prev) => prev.filter((t) => t.id !== id)), 3800);
  }, []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 top-5 z-[120] flex flex-col items-center gap-2 px-4"
      >
        {items.map((t) => {
          const Icon = t.type === 'success' ? CircleCheck : t.type === 'error' ? CircleAlert : Info;
          const tone =
            t.type === 'success' ? 'text-gold-300' : t.type === 'error' ? 'text-red-300' : 'text-ivory/80';
          return (
            <div
              key={t.id}
              className="toast-in pointer-events-auto flex max-w-md items-center gap-3 rounded-[3px] border border-white/10 bg-ink-800/95 px-5 py-3.5 text-sm text-ivory shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            >
              <Icon className={`size-5 shrink-0 ${tone}`} />
              <span className="leading-relaxed">{t.message}</span>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
