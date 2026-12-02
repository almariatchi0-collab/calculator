import { useState } from 'react';
import { Briefcase, Calculator as CalcIcon, GraduationCap, Percent, Ruler, ShieldCheck, ShoppingCart, Zap } from 'lucide-react';
import Calculator, { formatNumber } from './Calculator';
import './calculator.css';

const purposes = [
  { icon: Zap, title: 'السرعة وتوفير الوقت', text: 'تنجز العمليات الطويلة في ثوانٍ بدل الحساب الذهني أو على الورق.' },
  { icon: ShieldCheck, title: 'الدقة وتقليل الأخطاء', text: 'تعطيك نتائج صحيحة، خصوصاً مع الأرقام الكبيرة والكسور العشرية.' },
  { icon: ShoppingCart, title: 'الحياة اليومية', text: 'مقارنة الأسعار، وتقسيم الفواتير، وحساب المصاريف والميزانية الشهرية.' },
  { icon: Briefcase, title: 'التجارة والأعمال', text: 'حساب الأرباح والخصومات والنسب المئوية وإجمالي المبيعات بسهولة.' },
  { icon: GraduationCap, title: 'التعليم والتعلّم', text: 'تساعد الطلاب على التحقق من الحلول والتركيز على فهم المسألة بدل الحساب.' },
  { icon: Ruler, title: 'العلوم والهندسة', text: 'تدعم القياسات والجذور والعمليات المتكررة التي تحتاج إلى دقة عالية.' },
];

function DiscountTool() {
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const p = Number(price);
  const d = Number(discount);
  const ready = price !== '' && discount !== '' && p >= 0 && d >= 0 && d <= 100;
  const invalid = (discount !== '' && (d < 0 || d > 100)) || (price !== '' && p < 0);
  const saving = ready ? parseFloat(((p * d) / 100).toFixed(2)) : 0;
  const final = ready ? parseFloat((p - saving).toFixed(2)) : 0;

  return <div className="tool-card">
    <div className="tool-head"><span className="tool-icon"><Percent size={20} /></span><div><h3>حاسبة الخصم</h3><p>اعرف السعر بعد الخصم وقيمة ما وفّرته.</p></div></div>
    <div className="tool-fields">
      <label>السعر الأصلي<input type="number" inputMode="decimal" min="0" value={price} onChange={e => setPrice(e.target.value)} placeholder="مثال: 5000" /></label>
      <label>نسبة الخصم (%)<input type="number" inputMode="decimal" min="0" max="100" value={discount} onChange={e => setDiscount(e.target.value)} placeholder="مثال: 20" /></label>
    </div>
    {invalid && <p className="tool-error" role="alert">أدخل سعراً موجباً ونسبة خصم بين 0 و100.</p>}
    <div className="tool-result" aria-live="polite">
      <div><span>قيمة الخصم</span><strong dir="ltr">{ready ? formatNumber(saving) : '—'}</strong></div>
      <div className="tool-final"><span>السعر بعد الخصم</span><strong dir="ltr">{ready ? formatNumber(final) : '—'}</strong></div>
    </div>
  </div>;
}

export default function CalculatorSite() {
  return <div className="calc-site" dir="rtl">
    <header className="site-bar"><div className="wrap bar-inner">
      <a href="#calculator" className="logo"><span><CalcIcon size={20} /></span> الآلة الحاسبة</a>
      <nav aria-label="التنقل"><a href="#calculator">الحاسبة</a><a href="#purpose">الهدف منها</a><a href="#discount">حاسبة الخصم</a></nav>
    </div></header>

    <main>
      <section className="hero-section" id="calculator"><div className="wrap hero-grid">
        <div className="hero-text">
          <span className="tag">حسابات سريعة ودقيقة</span>
          <h1>آلة حاسبة بسيطة،<br /><span>لنتائج دقيقة.</span></h1>
          <p>أجرِ الجمع والطرح والضرب والقسمة والنسبة المئوية والجذر التربيعي بسهولة، من الجوال أو الحاسوب، وبدون تسجيل أو تحميل.</p>
          <ul className="hero-points"><li>تعمل بالنقر أو بلوحة المفاتيح</li><li>تحفظ سجلاً بآخر عملياتك</li><li>مجانية وتعمل على كل الأجهزة</li></ul>
          <p className="shortcut-note">اختصارات لوحة المفاتيح: الأرقام والعمليات <b dir="ltr">+ − × ÷</b>، <b dir="ltr">Enter</b> للنتيجة، <b dir="ltr">Backspace</b> للحذف، <b dir="ltr">Esc</b> للمسح.</p>
        </div>
        <Calculator />
      </div></section>

      <section className="section" id="purpose"><div className="wrap">
        <div className="section-head"><span className="tag">الهدف من استعمال الآلة الحاسبة</span><h2>لماذا نستخدم الآلة الحاسبة؟</h2><p>الهدف الأساسي من الآلة الحاسبة هو إجراء العمليات الحسابية بسرعة ودقة، ليتفرغ الإنسان لاتخاذ القرار وفهم النتائج بدل قضاء الوقت في الحساب اليدوي.</p></div>
        <div className="purpose-grid">{purposes.map(({ icon: Icon, title, text }) => <article key={title}><span><Icon size={22} strokeWidth={1.6} /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div></section>

      <section className="section section-alt" id="discount"><div className="wrap discount-grid">
        <div className="section-head left-aligned"><span className="tag">أداة مفيدة</span><h2>احسب خصمك في ثوانٍ</h2><p>من أشهر استخدامات الآلة الحاسبة في التسوق: معرفة السعر النهائي بعد الخصم. أدخل السعر ونسبة الخصم وسترى النتيجة فوراً.</p></div>
        <DiscountTool />
      </div></section>
    </main>

    <footer className="site-footer"><div className="wrap"><span>© {new Date().getFullYear()} الآلة الحاسبة</span><span>موقع بسيط لحسابات سريعة ودقيقة</span></div></footer>
  </div>;
}
