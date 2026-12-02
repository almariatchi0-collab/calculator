import { useMemo, useState } from 'react';
import { ArrowDown, ArrowLeft, SlidersHorizontal } from 'lucide-react';
import type { Category, Product } from '../types';
import ProductCard from './ProductCard';

interface Props {
  products: Product[];
  category: Category;
  onCategory: (category: Category) => void;
  favorites: string[];
  onFavorite: (id: string) => void;
  onOpen: (product: Product) => void;
}

const tabs: { id: Category; label: string }[] = [{ id: 'all', label: 'الكل' }, { id: 'clothing', label: 'الملابس' }, { id: 'shoes', label: 'الأحذية' }, { id: 'new', label: 'وصل حديثاً' }];

export default function Collection({ products, category, onCategory, favorites, onFavorite, onOpen }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('featured');
  const filtered = useMemo(() => {
    const result = products.filter(p => category === 'all' || (category === 'new' ? p.isNew : p.category === category));
    if (sort === 'low') result.sort((a, b) => a.price - b.price);
    if (sort === 'high') result.sort((a, b) => b.price - a.price);
    if (sort === 'new') result.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    return result;
  }, [products, category, sort]);
  const visible = expanded ? filtered : filtered.slice(0, 4);

  return <section className="collection section-space" id="collection"><div className="container">
    <div className="section-heading"><div><span className="eyebrow">THE COLLECTION</span><h2>تشكيلة تليق بك<span>.</span></h2><p>قطع مختارة بعناية، لتصنع إطلالتك الخاصة.</p></div><button className="text-link" onClick={() => { onCategory('all'); setExpanded(true); }}>عرض جميع المنتجات <ArrowLeft size={17} /></button></div>
    <div className="collection-toolbar"><div className="filter-tabs" role="tablist" aria-label="تصنيف المنتجات">{tabs.map(tab => <button key={tab.id} role="tab" aria-selected={category === tab.id} className={category === tab.id ? 'active' : ''} onClick={() => { onCategory(tab.id); setExpanded(false); }}>{tab.label}{tab.id === 'new' && <span className="tab-dot" />}</button>)}</div><div className="sort-control"><SlidersHorizontal size={15} /><select aria-label="ترتيب المنتجات" value={sort} onChange={e => setSort(e.target.value)}><option value="featured">مختاراتنا لك</option><option value="new">الأحدث أولاً</option><option value="low">السعر: الأقل أولاً</option><option value="high">السعر: الأعلى أولاً</option></select><span className="product-count">{filtered.length} منتجات</span></div></div>
    <div className="product-grid">{visible.map(product => <ProductCard key={product.id} product={product} favorite={favorites.includes(product.id)} onFavorite={onFavorite} onOpen={onOpen} />)}</div>
    {filtered.length === 0 && <div className="empty-state"><SlidersHorizontal size={35} /><h3>لا توجد منتجات في هذا القسم حالياً</h3><p>جرّب تصنيفاً آخر أو عد لاحقاً للاطلاع على الجديد.</p><button className="button button-light" onClick={() => onCategory('all')}>عرض كل المنتجات</button></div>}
    {filtered.length > 4 && <div className="load-more"><button className="button button-outline" onClick={() => setExpanded(!expanded)}>{expanded ? 'عرض أقل' : `اكتشف المزيد (${filtered.length - 4})`}<ArrowDown size={16} className={expanded ? 'rotate-180' : ''} /></button></div>}
  </div></section>;
}
