import { useEffect, useState, type ReactNode } from 'react';
import {
  Calculator,
  Check,
  Clock,
  Delete,
  Divide,
  Equal,
  GraduationCap,
  Minus,
  Percent,
  Plus,
  ShoppingCart,
  X,
  Zap,
} from 'lucide-react';

/* ─────────────── Calculator logic ─────────────── */

type OpKey = '+' | '-' | '*' | '/';

const OP_SYMBOL: Record<OpKey, string> = { '+': '+', '-': '−', '*': '×', '/': '÷' };

/** Clean floating-point noise (0.1 + 0.2 → 0.3) and cap precision. */
function fmt(n: number): string {
  if (!Number.isFinite(n)) return 'خطأ';
  return String(parseFloat(n.toPrecision(12)));
}

function calculate(a: number, b: number, op: OpKey): number | null {
  switch (op) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return b === 0 ? null : a / b;
  }
}

interface CalcState {
  display: string;
  acc: number | null;
  op: OpKey | null;
  waiting: boolean;
  expr: string;
  error: boolean;
}

const INITIAL: CalcState = { display: '0', acc: null, op: null, waiting: false, expr: '', error: false };

type Action =
  | { type: 'digit'; digit: string }
  | { type: 'decimal' }
  | { type: 'op'; op: OpKey }
  | { type: 'equals' }
  | { type: 'clear' }
  | { type: 'backspace' }
  | { type: 'sign' }
  | { type: 'percent' };

function failState(expression: string): CalcState {
  return { display: 'خطأ', acc: null, op: null, waiting: true, expr: expression, error: true };
}

function transition(s: CalcState, a: Action): CalcState {
  switch (a.type) {
    case 'clear':
      return INITIAL;

    case 'digit': {
      if (s.error) return { ...INITIAL, display: a.digit };
      if (s.waiting) return { ...s, display: a.digit, waiting: false, expr: s.acc === null ? '' : s.expr };
      if (s.display === '0') return { ...s, display: a.digit };
      if (s.display === '-0') return { ...s, display: `-${a.digit}` };
      if (s.display.replace('-', '').replace('.', '').length >= 12) return s;
      return { ...s, display: s.display + a.digit };
    }

    case 'decimal': {
      if (s.error) return { ...INITIAL, display: '0.' };
      if (s.waiting) return { ...s, display: '0.', waiting: false };
      if (s.display.includes('.')) return s;
      return { ...s, display: s.display + '.' };
    }

    case 'op': {
      if (s.error) return s;
      const cur = parseFloat(s.display);
      let newAcc: number;
      let newDisplay = s.display;
      if (s.acc !== null && s.op && !s.waiting) {
        const r = calculate(s.acc, cur, s.op);
        if (r === null) return failState(`${fmt(s.acc)} ${OP_SYMBOL[s.op]} ${fmt(cur)} =`);
        newAcc = r;
        newDisplay = fmt(r);
      } else if (s.acc !== null && s.waiting) {
        newAcc = s.acc;
      } else {
        newAcc = cur;
      }
      return { ...s, display: newDisplay, acc: newAcc, op: a.op, waiting: true, expr: `${fmt(newAcc)} ${OP_SYMBOL[a.op]}` };
    }

    case 'equals': {
      if (s.error || s.acc === null || !s.op) return s;
      const cur = parseFloat(s.display);
      const r = calculate(s.acc, cur, s.op);
      if (r === null) return failState(`${fmt(s.acc)} ${OP_SYMBOL[s.op]} ${fmt(cur)} =`);
      return {
        ...s,
        display: fmt(r),
        acc: null,
        op: null,
        waiting: true,
        expr: `${fmt(s.acc)} ${OP_SYMBOL[s.op]} ${fmt(cur)} =`,
      };
    }

    case 'backspace': {
      if (s.error || s.waiting) return s;
      const d = s.display;
      return { ...s, display: d.length <= 1 || (d.length === 2 && d.startsWith('-')) ? '0' : d.slice(0, -1) };
    }

    case 'sign': {
      if (s.error || s.display === '0') return s;
      return { ...s, display: s.display.startsWith('-') ? s.display.slice(1) : `-${s.display}` };
    }

    case 'percent': {
      if (s.error) return s;
      return { ...s, display: fmt(parseFloat(s.display) / 100) };
    }
  }
}

type BtnVariant = 'num' | 'fn' | 'op' | 'eq' | 'clear';

function CalcBtn({
  children,
  onClick,
  variant = 'num',
  label,
}: {
  children: ReactNode;
  onClick: () => void;
  variant?: BtnVariant;
  label?: string;
}) {
  const styles: Record<BtnVariant, string> = {
    num: 'bg-white/[0.07] text-ivory hover:bg-white/[0.14]',
    fn: 'bg-white/[0.15] text-ivory hover:bg-white/[0.23]',
    op: 'bg-gold text-ink hover:bg-gold-light',
    eq: 'bg-gold text-ink shadow-[0_12px_32px_-10px_rgba(200,170,120,0.75)] hover:bg-gold-light',
    clear: 'bg-red-400/15 text-xl font-bold text-red-300 hover:bg-red-400/25',
  };
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`grid h-16 place-items-center rounded-2xl text-2xl font-medium transition-all duration-150 select-none active:scale-95 sm:h-[4.5rem] ${styles[variant]}`}
    >
      {children}
    </button>
  );
}

function CalculatorApp() {
  const [state, setState] = useState<CalcState>(INITIAL);
  const { display, expr, error } = state;

  const dispatch = (a: Action) => setState((prev) => transition(prev, a));

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) dispatch({ type: 'digit', digit: e.key });
      else if (e.key === '.' || e.key === ',') dispatch({ type: 'decimal' });
      else if (e.key === '+') dispatch({ type: 'op', op: '+' });
      else if (e.key === '-') dispatch({ type: 'op', op: '-' });
      else if (e.key === '*') dispatch({ type: 'op', op: '*' });
      else if (e.key === '/') {
        e.preventDefault();
        dispatch({ type: 'op', op: '/' });
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        dispatch({ type: 'equals' });
      } else if (e.key === 'Escape') dispatch({ type: 'clear' });
      else if (e.key === 'Backspace') dispatch({ type: 'backspace' });
      else if (e.key === '%') dispatch({ type: 'percent' });
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  const displaySize =
    display.length <= 9
      ? 'text-5xl sm:text-6xl'
      : display.length <= 13
        ? 'text-4xl sm:text-5xl'
        : 'text-3xl sm:text-4xl';

  return (
    <div className="w-full max-w-md rounded-[1.75rem] border border-white/10 bg-ink p-5 shadow-[0_40px_80px_-30px_rgba(20,20,20,0.55)] sm:p-7">
      {/* Display */}
      <div dir="ltr" className="mb-5 rounded-2xl bg-white/[0.05] px-5 py-4 text-right">
        <p className="h-7 truncate text-lg text-ivory/45">{expr || ' '}</p>
        <p className={`mt-1 truncate font-medium ${displaySize} ${error ? 'text-red-300' : 'text-ivory'}`}>
          {display}
        </p>
      </div>

      {/* Keys */}
      <div dir="ltr" className="grid grid-cols-4 gap-2.5 sm:gap-3">
        <CalcBtn variant="clear" onClick={() => dispatch({ type: 'clear' })} label="مسح الكل">
          C
        </CalcBtn>
        <CalcBtn variant="fn" onClick={() => dispatch({ type: 'backspace' })} label="حذف الرقم الأخير">
          <Delete className="size-6" />
        </CalcBtn>
        <CalcBtn variant="fn" onClick={() => dispatch({ type: 'percent' })} label="النسبة المئوية">
          <Percent className="size-6" />
        </CalcBtn>
        <CalcBtn variant="op" onClick={() => dispatch({ type: 'op', op: '/' })} label="القسمة">
          <Divide className="size-6" />
        </CalcBtn>

        <CalcBtn onClick={() => dispatch({ type: 'digit', digit: '7' })}>7</CalcBtn>
        <CalcBtn onClick={() => dispatch({ type: 'digit', digit: '8' })}>8</CalcBtn>
        <CalcBtn onClick={() => dispatch({ type: 'digit', digit: '9' })}>9</CalcBtn>
        <CalcBtn variant="op" onClick={() => dispatch({ type: 'op', op: '*' })} label="الضرب">
          <X className="size-6" />
        </CalcBtn>

        <CalcBtn onClick={() => dispatch({ type: 'digit', digit: '4' })}>4</CalcBtn>
        <CalcBtn onClick={() => dispatch({ type: 'digit', digit: '5' })}>5</CalcBtn>
        <CalcBtn onClick={() => dispatch({ type: 'digit', digit: '6' })}>6</CalcBtn>
        <CalcBtn variant="op" onClick={() => dispatch({ type: 'op', op: '-' })} label="الطرح">
          <Minus className="size-6" />
        </CalcBtn>

        <CalcBtn onClick={() => dispatch({ type: 'digit', digit: '1' })}>1</CalcBtn>
        <CalcBtn onClick={() => dispatch({ type: 'digit', digit: '2' })}>2</CalcBtn>
        <CalcBtn onClick={() => dispatch({ type: 'digit', digit: '3' })}>3</CalcBtn>
        <CalcBtn variant="op" onClick={() => dispatch({ type: 'op', op: '+' })} label="الجمع">
          <Plus className="size-6" />
        </CalcBtn>

        <CalcBtn variant="fn" onClick={() => dispatch({ type: 'sign' })} label="تغيير الإشارة">
          ±
        </CalcBtn>
        <CalcBtn onClick={() => dispatch({ type: 'digit', digit: '0' })}>0</CalcBtn>
        <CalcBtn onClick={() => dispatch({ type: 'decimal' })} label="الفاصلة العشرية">
          .
        </CalcBtn>
        <CalcBtn variant="eq" onClick={() => dispatch({ type: 'equals' })} label="يساوي">
          <Equal className="size-7" />
        </CalcBtn>
      </div>

      <p className="mt-5 text-center text-sm leading-relaxed text-ivory/40">
        تعمل بلوحة المفاتيح أيضاً: الأرقام، <span dir="ltr">+ − * /</span>، <span dir="ltr">Enter</span> للحساب،{' '}
        <span dir="ltr">Backspace</span> للمسح، <span dir="ltr">Esc</span> للتصفير
      </p>
    </div>
  );
}

/* ─────────────── Page sections ─────────────── */

const PURPOSES = [
  {
    icon: Zap,
    title: 'السرعة الفائقة',
    text: 'إنجاز العمليات الحسابية في ثوانٍ معدودة مهما كبرت الأعداد وتشعّبت.',
  },
  {
    icon: Check,
    title: 'الدقة العالية',
    text: 'نتائج صحيحة موثوقة دون الوقوع في أخطاء الحساب الذهني أو اليدوي.',
  },
  {
    icon: Clock,
    title: 'توفير الوقت والجهد',
    text: 'توفّر على المستعمل وقتاً وجهداً كبيرين، خاصة في العمليات الطويلة والكسور العشرية.',
  },
  {
    icon: GraduationCap,
    title: 'دعم التعلّم والدراسة',
    text: 'تساعد التلاميذ والطلبة على التحقق من حلولهم ومتابعة دروس الرياضيات.',
  },
  {
    icon: ShoppingCart,
    title: 'استعمالات يومية',
    text: 'في التسوّق والفواتير وحساب الميزانية وتقسيم المصاريف في الحياة اليومية.',
  },
];

const OPS_CHIPS = ['+', '−', '×', '÷', '%', '±'];

export default function App() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-ink/10 bg-ivory/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#home" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-ink text-gold">
              <Calculator className="size-5" />
            </span>
            <span className="font-display text-xl font-semibold">الآلة الحاسبة</span>
          </a>
          <nav className="flex items-center gap-6 text-[15px] text-ink/65">
            <a href="#home" className="transition hover:text-ink">
              الرئيسية
            </a>
            <a href="#purpose" className="transition hover:text-ink">
              الهدف من الاستعمال
            </a>
          </nav>
        </div>
      </header>

      {/* Hero + calculator */}
      <main id="home" className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="anim-in flex items-center gap-3 text-gold" style={{ animationDelay: '0ms' }}>
              <span className="h-px w-10 bg-gold" />
              <span className="text-sm font-medium tracking-wide text-[#94784b]">أداة حسابية بسيطة وسريعة</span>
            </div>
            <h1
              className="anim-in mt-5 font-display text-4xl font-semibold leading-[1.3] sm:text-6xl"
              style={{ animationDelay: '120ms' }}
            >
              الآلة الحاسبة
              <br />
              <span className="text-gold">الإلكترونية</span>
            </h1>
            <p className="anim-in mt-6 max-w-xl text-lg leading-loose text-ink/70" style={{ animationDelay: '240ms' }}>
              موقع بسيط يوفّر لك آلة حاسبة فورية لإجراء العمليات الحسابية الأساسية — الجمع والطرح والضرب والقسمة
              والنسبة المئوية — بسرعة ودقة، أينما كنت ومن أي جهاز.
            </p>
            <ul className="anim-in mt-8 grid gap-3 text-[15px] text-ink/75" style={{ animationDelay: '360ms' }}>
              {['تعمل بالأزرار وبلوحة المفاتيح', 'نتائج دقيقة دون أخطاء عشرية', 'تصميم بسيط وواضح يناسب الجميع'].map(
                (t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-gold">
                      <Check className="size-3.5" />
                    </span>
                    {t}
                  </li>
                ),
              )}
            </ul>
            <div className="anim-in mt-9 flex flex-wrap gap-2" style={{ animationDelay: '480ms' }}>
              {OPS_CHIPS.map((s) => (
                <span
                  key={s}
                  className="grid size-11 place-items-center rounded-xl border border-ink/10 bg-white/60 font-display text-xl text-ink/80"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="anim-in flex justify-center" style={{ animationDelay: '200ms' }}>
            <CalculatorApp />
          </div>
        </div>
      </main>

      {/* Purpose */}
      <section id="purpose" className="bg-ink py-20 text-ivory sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-3 text-gold">
              <span className="h-px w-10 bg-gold/70" />
              <span className="text-sm font-medium tracking-wide">لماذا نستعملها؟</span>
              <span className="h-px w-10 bg-gold/70" />
            </div>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              الهدف من استعمال الآلة الحاسبة
            </h2>
            <p className="mt-5 leading-loose text-ivory/65">
              اخترع الإنسان الآلة الحاسبة لتخفيف عبء الحساب اليدوي، فأصبحت أداة لا غنى عنها في الدراسة والعمل والحياة
              اليومية، لما توفّره من سرعة ودقة وراحة.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PURPOSES.map((p) => (
              <article
                key={p.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-500 hover:border-gold/50 hover:bg-white/[0.07]"
              >
                <span className="grid size-13 place-items-center rounded-full border border-gold/40 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                  <p.icon className="size-6" strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2.5 leading-loose text-ivory/60">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink-soft text-ivory/50">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-2 px-5 py-10 text-center text-sm sm:px-8">
          <span className="grid size-10 place-items-center rounded-xl bg-white/[0.06] text-gold">
            <Calculator className="size-5" />
          </span>
          <p>الآلة الحاسبة الإلكترونية — موقع بسيط للعمليات الحسابية الأساسية</p>
          <p>© {year} جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </div>
  );
}
