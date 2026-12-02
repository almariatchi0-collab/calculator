import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, Lock, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import { useEscape, useLockBody } from '../../hooks/useUI';

export default function LoginModal() {
  const { login, closeLogin } = useStore();
  const toast = useToast();
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');

  useLockBody(true);
  useEscape(closeLogin);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!password) {
      setError('يرجى إدخال كلمة المرور');
      return;
    }
    if (login(password)) {
      toast('مرحبًا بك! يمكنك الآن إضافة صور الملابس والأحذية', 'success');
    } else {
      setError('كلمة المرور غير صحيحة، حاول مرة أخرى');
    }
  };

  return (
    <div
      className="fade-in fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-ink/85 p-4 backdrop-blur-md"
      onClick={closeLogin}
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-login-title"
    >
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="modal-in relative w-full max-w-md border border-white/10 bg-ink-800 p-8 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] sm:p-10"
      >
        <button type="button" onClick={closeLogin} className="icon-btn absolute left-4 top-4 size-10" aria-label="إغلاق">
          <X className="size-5" />
        </button>

        <div className="mx-auto grid size-16 place-items-center rounded-full border border-gold-400/50 text-gold-300">
          <Lock className="size-6" />
        </div>
        <h3 id="owner-login-title" className="mt-6 text-center font-display text-2xl text-ivory">
          دخول صاحب المحل
        </h3>
        <p className="mt-2 text-center text-sm leading-relaxed text-ivory/55">
          هذه المساحة مخصّصة لصاحب المحل لإضافة صور الملابس والأحذية وتعديل معلومات التواصل.
        </p>

        <label htmlFor="owner-password" className="label mt-8">
          كلمة المرور
        </label>
        <div className="relative">
          <input
            id="owner-password"
            type={show ? 'text' : 'password'}
            autoFocus
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            className="input pe-12"
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute inset-y-0 end-0 grid place-items-center px-4 text-ivory/45 transition hover:text-ivory"
            aria-label={show ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
          >
            {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        </div>
        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}

        <button type="submit" className="btn btn-gold mt-6 w-full">
          دخول إلى لوحة التحكم
        </button>
      </form>
    </div>
  );
}
