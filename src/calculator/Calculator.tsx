import { useEffect, useReducer } from 'react';
import { Delete as BackspaceIcon, History, Trash2 } from 'lucide-react';

type Op = '+' | '−' | '×' | '÷';
interface HistoryItem { expr: string; result: string }
interface State {
  current: string;
  prev: number | null;
  op: Op | null;
  overwrite: boolean;
  expr: string;
  error: string;
  history: HistoryItem[];
}
type Action =
  | { type: 'digit'; digit: string }
  | { type: 'dot' }
  | { type: 'op'; op: Op }
  | { type: 'equals' }
  | { type: 'clear' }
  | { type: 'backspace' }
  | { type: 'sign' }
  | { type: 'percent' }
  | { type: 'sqrt' }
  | { type: 'clearHistory' }
  | { type: 'useHistory'; value: string };

const MAX_DIGITS = 15;
const clean = (n: number) => parseFloat(n.toPrecision(12));

export const formatNumber = (value: string | number) => {
  const text = String(value);
  if (text.includes('e')) return text;
  const negative = text.startsWith('-');
  const [integer, decimal] = text.replace('-', '').split('.');
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${negative ? '-' : ''}${grouped}${decimal !== undefined ? `.${decimal}` : ''}`;
};

const compute = (a: number, b: number, op: Op): number | null => {
  switch (op) {
    case '+': return clean(a + b);
    case '−': return clean(a - b);
    case '×': return clean(a * b);
    case '÷': return b === 0 ? null : clean(a / b);
  }
};

const initial = (history: HistoryItem[] = []): State => ({ current: '0', prev: null, op: null, overwrite: false, expr: '', error: '', history });

function reducer(state: State, action: Action): State {
  if (action.type === 'clearHistory') return { ...state, history: [] };
  if (action.type === 'clear') return initial(state.history);
  const base = state.error ? initial(state.history) : state;

  switch (action.type) {
    case 'digit': {
      if (base.overwrite) return { ...base, current: action.digit, overwrite: false, expr: base.op ? base.expr : '' };
      if (base.current.replace(/[-.]/g, '').length >= MAX_DIGITS) return base;
      return { ...base, current: base.current === '0' ? action.digit : base.current + action.digit };
    }
    case 'dot': {
      if (base.overwrite) return { ...base, current: '0.', overwrite: false, expr: base.op ? base.expr : '' };
      return base.current.includes('.') ? base : { ...base, current: `${base.current}.` };
    }
    case 'op': {
      if (base.op && base.prev !== null && base.overwrite) {
        return { ...base, op: action.op, expr: `${formatNumber(base.prev)} ${action.op}` };
      }
      if (base.op && base.prev !== null) {
        const result = compute(base.prev, Number(base.current), base.op);
        if (result === null) return { ...initial(base.history), current: '0', error: 'لا يمكن القسمة على صفر' };
        return { ...base, prev: result, current: String(result), op: action.op, overwrite: true, expr: `${formatNumber(result)} ${action.op}` };
      }
      const value = Number(base.current);
      return { ...base, prev: value, op: action.op, overwrite: true, expr: `${formatNumber(value)} ${action.op}` };
    }
    case 'equals': {
      if (!base.op || base.prev === null) return base;
      const b = Number(base.current);
      const result = compute(base.prev, b, base.op);
      if (result === null) return { ...initial(base.history), error: 'لا يمكن القسمة على صفر' };
      const expr = `${formatNumber(base.prev)} ${base.op} ${formatNumber(b)}`;
      return { ...base, current: String(result), prev: null, op: null, overwrite: true, expr: `${expr} =`, history: [{ expr, result: String(result) }, ...base.history].slice(0, 20) };
    }
    case 'backspace': {
      if (base.overwrite) return base;
      const next = base.current.slice(0, -1);
      return { ...base, current: next === '' || next === '-' ? '0' : next };
    }
    case 'sign': {
      if (base.current === '0') return base;
      return { ...base, current: base.current.startsWith('-') ? base.current.slice(1) : `-${base.current}` };
    }
    case 'percent': {
      return { ...base, current: String(clean(Number(base.current) / 100)), overwrite: true };
    }
    case 'sqrt': {
      const value = Number(base.current);
      if (value < 0) return { ...initial(base.history), error: 'لا يمكن حساب الجذر لعدد سالب' };
      return { ...base, expr: `√(${formatNumber(base.current)})`, current: String(clean(Math.sqrt(value))), overwrite: true, op: null, prev: null };
    }
    case 'useHistory': {
      return { ...base, current: action.value, overwrite: true };
    }
    default:
      return base;
  }
}

const keyMap: Record<string, Action> = {
  '+': { type: 'op', op: '+' },
  '-': { type: 'op', op: '−' },
  '*': { type: 'op', op: '×' },
  'x': { type: 'op', op: '×' },
  '/': { type: 'op', op: '÷' },
  '=': { type: 'equals' },
  Enter: { type: 'equals' },
  '.': { type: 'dot' },
  ',': { type: 'dot' },
  '%': { type: 'percent' },
  Backspace: { type: 'backspace' },
  Escape: { type: 'clear' },
  Delete: { type: 'clear' },
};

export default function Calculator() {
  const [state, dispatch] = useReducer(reducer, undefined, () => initial());

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest('input, textarea, select') || event.ctrlKey || event.metaKey || event.altKey) return;
      if (/^[0-9]$/.test(event.key)) { event.preventDefault(); dispatch({ type: 'digit', digit: event.key }); return; }
      const action = keyMap[event.key];
      if (action) { event.preventDefault(); dispatch(action); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const shown = state.error || formatNumber(state.current);
  const sizeClass = state.error ? 'is-error' : shown.length > 16 ? 'is-xsmall' : shown.length > 11 ? 'is-small' : '';
  const digit = (d: string) => <button key={d} className="key" onClick={() => dispatch({ type: 'digit', digit: d })}>{d}</button>;
  const operator = (op: Op, label: string) => <button className={`key key-op ${state.op === op && state.overwrite ? 'is-active' : ''}`} aria-label={label} aria-pressed={state.op === op && state.overwrite} onClick={() => dispatch({ type: 'op', op })}>{op}</button>;

  return <div className="calc-card">
    <div className="calc-display" dir="ltr" aria-live="polite">
      <div className="calc-expression">{state.error ? '' : state.expr || '\u00A0'}</div>
      <output className={`calc-value ${sizeClass}`} aria-label={`النتيجة ${shown}`}>{shown}</output>
    </div>
    <div className="calc-keys" dir="ltr">
      <button className="key key-fn" onClick={() => dispatch({ type: 'clear' })} aria-label="مسح الكل">AC</button>
      <button className="key key-fn" onClick={() => dispatch({ type: 'backspace' })} aria-label="حذف آخر رقم"><BackspaceIcon size={21} strokeWidth={1.6} /></button>
      <button className="key key-fn" onClick={() => dispatch({ type: 'percent' })} aria-label="نسبة مئوية">%</button>
      <button className="key key-fn" onClick={() => dispatch({ type: 'sqrt' })} aria-label="الجذر التربيعي">√</button>
      {digit('7')}{digit('8')}{digit('9')}{operator('÷', 'قسمة')}
      {digit('4')}{digit('5')}{digit('6')}{operator('×', 'ضرب')}
      {digit('1')}{digit('2')}{digit('3')}{operator('−', 'طرح')}
      <button className="key key-fn" onClick={() => dispatch({ type: 'sign' })} aria-label="تغيير الإشارة">±</button>
      {digit('0')}
      <button className="key" onClick={() => dispatch({ type: 'dot' })} aria-label="فاصلة عشرية">.</button>
      {operator('+', 'جمع')}
      <button className="key key-equals" onClick={() => dispatch({ type: 'equals' })} aria-label="احسب النتيجة">=</button>
    </div>
    <div className="calc-history">
      <div className="calc-history-head"><span><History size={15} /> سجل العمليات</span>{state.history.length > 0 && <button onClick={() => dispatch({ type: 'clearHistory' })}><Trash2 size={13} /> مسح السجل</button>}</div>
      {state.history.length === 0 ? <p>ستظهر عملياتك الأخيرة هنا.</p> : <ul>{state.history.map((item, index) => <li key={`${item.expr}-${index}`}><button onClick={() => dispatch({ type: 'useHistory', value: item.result })} title="استخدم هذه النتيجة" dir="ltr"><span>{item.expr} =</span><strong>{formatNumber(item.result)}</strong></button></li>)}</ul>}
    </div>
  </div>;
}
