import { useState } from 'react';
import { ArrowUpLeft, Heart, MapPin, Menu, Phone, Search, Upload, X } from 'lucide-react';
import type { Category } from '../types';
import { formatPhone } from '../data';

interface Props {
  phone: string;
  favoritesCount: number;
  onSearch: () => void;
  onFavorites: () => void;
  onOwner: () => void;
  onCategory: (category: Category) => void;
}

export default function Header({ phone, favoritesCount, onSearch, onFavorites, onOwner, onCategory }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const navigate = (id: string, category?: Category) => {
    setActive(id);
    setMenuOpen(false);
    if (category) onCategory(category);
    document.getElementById(id === 'clothing' || id === 'shoes' ? 'collection' : id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return <>
    <div className="announcement">
      <div className="container announcement-inner">
        <span className="announcement-location"><MapPin size={13} /> فروع في عدة ولايات جزائرية</span>
        <span className="announcement-message">أناقة استثنائية. تفاصيل تصنع الفرق.</span>
        <a href={`tel:${phone}`} className="announcement-phone"><Phone size={12} /><span dir="ltr">{formatPhone(phone)}</span><ArrowUpLeft size={12} /></a>
      </div>
    </div>
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="brand" aria-label="حبيب الزوالي - الرئيسية" onClick={() => setActive('home')}>
          <span className="brand-mark">HZ<span>.</span></span>
          <span className="brand-text"><strong>حبيب الزوالي</strong><small>MEN’S WEAR · ALGERIA</small></span>
        </a>
        <nav className="desktop-nav" aria-label="القائمة الرئيسية">
          <button className={active === 'home' ? 'active' : ''} onClick={() => navigate('home')}>الرئيسية</button>
          <button className={active === 'clothing' ? 'active' : ''} onClick={() => navigate('clothing', 'clothing')}>الملابس</button>
          <button className={active === 'shoes' ? 'active' : ''} onClick={() => navigate('shoes', 'shoes')}>الأحذية</button>
          <button className={active === 'about' ? 'active' : ''} onClick={() => navigate('about')}>عن المتجر</button>
          <button className={active === 'reviews' ? 'active' : ''} onClick={() => navigate('reviews')}>آراء العملاء</button>
          <button className={active === 'contact' ? 'active' : ''} onClick={() => navigate('contact')}>تواصل معنا</button>
        </nav>
        <div className="header-actions">
          <button className="icon-button" onClick={onSearch} aria-label="البحث عن منتج"><Search size={20} strokeWidth={1.6} /></button>
          <button className="icon-button favorites-header" onClick={onFavorites} aria-label={`المفضلة، ${favoritesCount} منتجات`}><Heart size={20} strokeWidth={1.6} />{favoritesCount > 0 && <span className="count-badge">{favoritesCount}</span>}</button>
          <a className="header-contact" href={`tel:${phone}`}><Phone size={14} /><span>تواصل معنا</span></a>
          <span className="action-divider" />
          <button className="owner-button" onClick={onOwner}><Upload size={15} /><span>لوحة المالك</span></button>
          <button className="icon-button mobile-menu-button" aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
      {menuOpen && <nav className="mobile-nav" aria-label="قائمة الجوال">
        <button onClick={() => navigate('home')}>الرئيسية</button>
        <button onClick={() => navigate('clothing', 'clothing')}>الملابس</button>
        <button onClick={() => navigate('shoes', 'shoes')}>الأحذية</button>
        <button onClick={() => navigate('about')}>عن المتجر</button>
        <button onClick={() => navigate('reviews')}>آراء العملاء</button>
        <button onClick={() => navigate('contact')}>تواصل معنا</button>
        <button onClick={() => { setMenuOpen(false); onFavorites(); }}>المفضلة ({favoritesCount})</button>
        <button onClick={() => { setMenuOpen(false); onOwner(); }}>لوحة المالك</button>
      </nav>}
    </header>
  </>;
}
