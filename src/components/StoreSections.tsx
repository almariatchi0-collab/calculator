import { useState } from 'react';
import { ArrowLeft, ArrowUpLeft, Camera as Instagram, Check, Copy, MapPin, MessageCircle, Navigation, Phone, Share2, ShieldCheck, Star, Upload } from 'lucide-react';
import { formatPhone, mapUrl, reviews, reviewsUrl, storeImage } from '../data';
import type { StoreSettings } from '../types';

interface Props {
  settings: StoreSettings;
  onCategory: (category: 'clothing' | 'shoes') => void;
  onOwner: () => void;
  onToast: (message: string) => void;
}

function FacebookIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>;
}

function Stars({ rating }: { rating: number }) {
  return <span className="stars" aria-label={`${rating} من 5 نجوم`}>{[1, 2, 3, 4, 5].map(n => <Star key={n} size={13} fill={n <= rating ? 'currentColor' : 'none'} />)}</span>;
}

export default function StoreSections({ settings, onCategory, onOwner, onToast }: Props) {
  const [reviewSort, setReviewSort] = useState('high');
  const [copied, setCopied] = useState(false);
  const sortedReviews = [...reviews].sort((a, b) => reviewSort === 'high' ? b.rating - a.rating : a.rating - b.rating);
  const copyAddress = async () => {
    try { await navigator.clipboard.writeText(settings.address); setCopied(true); onToast('تم نسخ عنوان المحل'); setTimeout(() => setCopied(false), 2500); }
    catch { onToast(settings.address); }
  };
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'حبيب الزوالي — للأزياء الرجالية', text: 'اكتشف تشكيلة حبيب الزوالي للملابس والأحذية الرجالية', url: window.location.href });
      else { await navigator.clipboard.writeText(window.location.href); onToast('تم نسخ رابط الموقع لمشاركته'); }
    } catch { onToast('يمكنك نسخ رابط الموقع من شريط العنوان'); }
  };

  return <>
    <section className="editorial-section"><div className="container editorial-grid">
      <button className="editorial-card clothing-editorial" onClick={() => onCategory('clothing')}><img src="https://images.pexels.com/photos/2897522/pexels-photo-2897522.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=700&q=85" alt="إطلالة رجالية عصرية" loading="lazy" /><span className="editorial-shade" /><span className="editorial-content"><span className="eyebrow">MADE TO STAND OUT</span><strong>إطلالة متكاملة.</strong><span>ملابس تعكس شخصيتك، وتفاصيل تصنع الفرق.</span><span className="editorial-link">تسوّق الملابس <ArrowLeft size={18} /></span></span><span className="editorial-number">01</span></button>
      <button className="editorial-card shoes-editorial" onClick={() => onCategory('shoes')}><img src="https://images.pexels.com/photos/12628400/pexels-photo-12628400.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=700&q=85" alt="حذاء رياضي أبيض أنيق" loading="lazy" /><span className="editorial-shade" /><span className="editorial-content"><span className="eyebrow">EVERY STEP COUNTS</span><strong>خطوة بثقة.</strong><span>أحذية تجمع بين الراحة والأناقة.</span><span className="editorial-link">اكتشف الأحذية <ArrowLeft size={18} /></span></span><span className="editorial-number">02</span></button>
    </div></section>

    <section className="about-section section-space" id="about"><div className="container about-grid">
      <div className="about-image"><img src={storeImage} alt="أجواء راقية في متجر ملابس رجالية" loading="lazy" /><span className="image-caption">STYLE IS PERSONAL. MAKE IT YOURS.</span><div className="about-image-badge"><strong>HZ<span>.</span></strong><span>حبيب الزوالي<br />أناقة في كل ولاية</span></div></div>
      <div className="about-copy"><span className="eyebrow">MORE THAN A STORE</span><h2>أناقة تعرفها.<br />وثقة تستحقها.</h2><p>في فروعنا بعدة ولايات من الجزائر، نختار لك ملابس وأحذية تجمع بين الجودة والراحة والأناقة. عند حبيب الزوالي، نؤمن أن أسلوبك ليس مجرد ما ترتديه، بل طريقة تعبيرك عن نفسك.</p><p>من القطع الأساسية اليومية إلى الإطلالات التي تلفت الأنظار، ستجد هنا ما يشبهك.</p><div className="about-values"><span><ShieldCheck size={19} /> اختيارات بعناية</span><span><Star size={19} /> خدمة واهتمام</span></div><a href="#contact" className="button button-light">تعرّف علينا عن قرب <ArrowLeft size={18} /></a></div>
    </div></section>

    <section className="reviews-section section-space" id="reviews"><div className="container">
      <div className="section-heading"><div><span className="eyebrow">REAL PEOPLE. REAL STYLE.</span><h2>ثقتكم، حكايتنا<span>.</span></h2><p>آراء عملائنا، وبصمة نعتز بها.</p></div><div className="reviews-summary"><strong>4.3<span>/5</span></strong><div><Stars rating={4} /><span>بناءً على 21 تقييمًا في Google</span></div></div></div>
      <div className="reviews-toolbar"><span>آراء مختارة من Google</span><select aria-label="ترتيب التقييمات" value={reviewSort} onChange={e => setReviewSort(e.target.value)}><option value="high">الأعلى تقييماً</option><option value="low">الأقل تقييماً</option></select></div>
      <div className="reviews-grid">{sortedReviews.map(review => <article className="review-card" key={review.id}><div className="review-card-top"><div className="review-person"><span className="review-avatar">{review.initials}</span><div><strong>{review.name}</strong><span>{review.date}</span></div></div><span className="review-google">G</span></div><Stars rating={review.rating} /><p>« {review.text} »</p><span className="review-source">تقييم منشور على Google</span></article>)}</div>
      <div className="reviews-footer"><a href={reviewsUrl} target="_blank" rel="noreferrer" className="text-link">عرض جميع التقييمات على Google <ArrowUpLeft size={17} /></a><a href={reviewsUrl} target="_blank" rel="noreferrer" className="button button-outline">شاركنا تجربتك <Star size={16} /></a></div>
    </div></section>

    <section className="contact-section section-space" id="contact"><div className="container"><div className="section-heading"><div><span className="eyebrow">COME SAY HELLO</span><h2>ننتظرك في المحل<span>.</span></h2><p>زورنا، جرّب، واختر ما يشبهك.</p></div><button className="text-link" onClick={share}>مشاركة الموقع <Share2 size={17} /></button></div><div className="contact-grid">
      <div className="contact-details"><div className="contact-info"><MapPin size={22} /><div><span>موقعنا</span><strong>{settings.address}</strong><small>رمز الموقع: <b dir="ltr">3QF8+VPQ</b></small></div></div><div className="contact-info"><Phone size={22} /><div><span>تواصل مع صاحب المحل</span><a href={`tel:${settings.phone}`} dir="ltr">{formatPhone(settings.phone)}</a><small>للاستفسار عن المقاسات والأسعار والتوفر</small></div></div><div className="contact-social"><span>تابعنا على</span><a href={settings.facebook} target="_blank" rel="noreferrer"><FacebookIcon size={17} /> فيسبوك</a><a href={settings.instagram} target="_blank" rel="noreferrer"><Instagram size={17} /> إنستغرام</a></div><div className="contact-buttons"><a className="button button-light" href={mapUrl} target="_blank" rel="noreferrer"><Navigation size={17} /> اتجاهات الوصول</a><button className="button button-outline" onClick={copyAddress}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied ? 'تم النسخ' : 'نسخ العنوان'}</button></div></div>
      <a className="map-preview" href={mapUrl} target="_blank" rel="noreferrer" aria-label="افتح موقع حبيب الزوالي في خرائط Google"><svg viewBox="0 0 620 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="map-blocks" width="115" height="90" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><rect width="115" height="90" fill="#191b1c" /><rect x="9" y="9" width="97" height="72" rx="5" fill="#222526" /><path d="M0 0H115V90" stroke="#343839" strokeWidth="8" fill="none" /></pattern></defs><rect width="620" height="300" fill="url(#map-blocks)" /><path d="M-40 260L660 20M160 -30L390 340M-30 105L660 240" stroke="#444949" strokeWidth="17" fill="none" /><path d="M-40 260L660 20M160 -30L390 340M-30 105L660 240" stroke="#282c2d" strokeWidth="11" fill="none" /><path d="M470 -30Q330 130 520 330" stroke="#414749" strokeWidth="8" fill="none" /><text x="410" y="75" fill="#777f80" fontSize="14" fontFamily="sans-serif" direction="rtl">برج بوعريريج</text><text x="80" y="230" fill="#777f80" fontSize="13" fontFamily="sans-serif" direction="rtl">سوق الفلاح</text><text x="390" y="240" fill="#777f80" fontSize="12" fontFamily="sans-serif" direction="rtl">أوريدو</text></svg><span className="map-pin"><MapPin size={28} fill="white" stroke="#111" /></span><span className="map-store-label"><strong>حبيب الزوالي</strong><span>فرع برج بوعريريج · أمام أوريدو</span></span><span className="map-open"><span>افتح في خرائط Google</span><ArrowUpLeft size={17} /></span><span className="map-disclaimer">خريطة توضيحية</span></a>
    </div></div></section>

    <section className="contact-banner"><div className="container contact-banner-inner"><div><span className="eyebrow">LET’S TALK STYLE</span><h2>إطلالتك الجديدة تبدأ بمحادثة.</h2><p>نحن هنا لنساعدك في اختيار ما يناسبك.</p></div><a href={`https://wa.me/213${settings.phone.replace(/^0/, '')}`} target="_blank" rel="noreferrer" className="button button-dark"><MessageCircle size={19} /> تواصل عبر واتساب <ArrowUpLeft size={18} /></a></div></section>

    <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><a href="#home" className="brand"><span className="brand-mark">HZ<span>.</span></span><span className="brand-text"><strong>حبيب الزوالي</strong><small>MEN’S WEAR · ALGERIA</small></span></a><p>أناقة تليق بك. جودة تستحقها.<br />ملابس وأحذية رجالية في عدة ولايات من الجزائر.</p></div><div className="footer-links"><h3>اكتشف المتجر</h3><button onClick={() => onCategory('clothing')}>الملابس الرجالية</button><button onClick={() => onCategory('shoes')}>الأحذية الرياضية</button><a href="#about">عن حبيب الزوالي</a><a href="#reviews">آراء العملاء</a></div><div className="footer-links"><h3>تواصل معنا</h3><a href={`tel:${settings.phone}`} dir="ltr">{formatPhone(settings.phone)}</a><a href={mapUrl} target="_blank" rel="noreferrer">فرع برج بوعريريج، الجزائر</a><a href={settings.facebook} target="_blank" rel="noreferrer">صفحتنا على فيسبوك</a><a href={settings.instagram} target="_blank" rel="noreferrer">تابعنا على إنستغرام</a></div><div className="footer-social"><h3>تابع جديدنا</h3><div><a href={settings.facebook} target="_blank" rel="noreferrer" aria-label="حبيب الزوالي على فيسبوك"><FacebookIcon size={20} /></a><a href={settings.instagram} target="_blank" rel="noreferrer" aria-label="حبيب الزوالي على إنستغرام"><Instagram size={20} /></a><a href="https://www.tiktok.com/@hbibazawali_34" target="_blank" rel="noreferrer" aria-label="حبيب الزوالي على تيك توك"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 3v12a5 5 0 1 1-5-5M14 3c0 4 3 6 7 6" /></svg></a><a href={`https://wa.me/213${settings.phone.replace(/^0/, '')}`} target="_blank" rel="noreferrer" aria-label="تواصل عبر واتساب"><MessageCircle size={20} /></a></div><button className="footer-owner" onClick={onOwner}><Upload size={13} /> مساحة المالك</button></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} حبيب الزوالي — جميع الحقوق محفوظة.</span><span>صُنع بشغف للأناقة الرجالية <span className="footer-dot">•</span> ALGERIA</span></div></div></footer>
  </>;
}
