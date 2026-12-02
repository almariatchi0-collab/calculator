import { ArrowDown, ArrowLeft, ArrowUpLeft, MapPin, Phone, ShieldCheck, Star, Tag } from 'lucide-react';
import { formatPhone, heroImage } from '../data';

export default function Hero({ onCollection, phone }: { onCollection: () => void; phone: string }) {
  return <>
    <section className="hero" id="home">
      <div className="hero-image-wrap"><img className="hero-image" src={heroImage} alt="إطلالة رجالية أنيقة باللون الأسود من تشكيلة حبيب الزوالي" fetchPriority="high" /></div>
      <div className="hero-shade" />
      <div className="hero-outline" aria-hidden="true">HZ</div>
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow"><span /> NEW SEASON. NEW YOU.</div>
          <h1>أناقتك،<br /><span>بأسلوبك.</span></h1>
          <p>ملابس وأحذية رجالية مختارة بعناية.<br />جودة تلمسها، وأناقة ترافقك في كل خطوة.</p>
          <div className="hero-actions">
            <button className="button button-light" onClick={onCollection}>اكتشف التشكيلة <ArrowLeft size={19} /></button>
            <a className="button button-outline" href={`tel:${phone}`}><Phone size={16} /> تواصل معنا</a>
          </div>
          <a className="hero-note" href={`tel:${phone}`}><Phone size={12} /><span>للتواصل المباشر:</span><strong dir="ltr">{formatPhone(phone)}</strong></a>
        </div>
        <div className="hero-photo-caption"><span>THE EVERYDAY</span><strong>ELEVATED.</strong><span className="caption-line" /></div>
        <a href="#reviews" className="hero-rating">
          <span className="google-letter">G</span>
          <div><div className="rating-top"><strong>4.3</strong><span className="stars">{[1, 2, 3, 4, 5].map(n => <Star key={n} size={12} fill={n < 5 ? 'currentColor' : 'none'} />)}</span></div><span>21 تقييمًا من عملائنا على Google</span></div>
          <ArrowUpLeft size={17} />
        </a>
        <span className="hero-side-text">ALGERIA — MULTIPLE BRANCHES</span>
        <a href="#collection" className="hero-scroll" aria-label="انتقل إلى المنتجات"><ArrowDown size={18} /></a>
      </div>
    </section>
    <div className="benefits"><div className="container benefits-inner">
      <div className="benefit"><ShieldCheck size={25} strokeWidth={1.3} /><div><strong>جودة تستحقها</strong><span>اختيارات نعتني بأدق تفاصيلها</span></div></div>
      <div className="benefit"><Tag size={25} strokeWidth={1.3} /><div><strong>أناقة بأسعار تناسبك</strong><span>أفضل قيمة لإطلالتك القادمة</span></div></div>
      <div className="benefit"><MapPin size={25} strokeWidth={1.3} /><div><strong>فروعنا في عدة ولايات</strong><span>قريبون منك في كل مكان</span></div></div>
    </div></div>
  </>;
}
