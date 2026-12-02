import { ArrowUpLeft, Heart } from 'lucide-react';
import type { Product } from '../types';
import { formatPrice } from '../data';

interface Props {
  product: Product;
  favorite: boolean;
  onFavorite: (id: string) => void;
  onOpen: (product: Product) => void;
}

export default function ProductCard({ product, favorite, onFavorite, onOpen }: Props) {
  return <article className="product-card">
    <div className={`product-image-wrap ${product.category === 'shoes' ? 'shoe-image' : ''}`}>
      <button className="product-image-button" onClick={() => onOpen(product)} aria-label={`عرض ${product.name}`}>
        <img src={product.image} alt={product.name} style={{ objectPosition: product.imagePosition || 'center' }} loading="lazy" />
        <span className="quick-view">اكتشف التفاصيل <ArrowUpLeft size={17} /></span>
      </button>
      {product.badge && <span className={`product-badge ${product.badge === 'جديد' ? 'badge-new' : ''}`}>{product.badge}</span>}
      <button className={`favorite-button ${favorite ? 'is-favorite' : ''}`} onClick={() => onFavorite(product.id)} aria-label={favorite ? `إزالة ${product.name} من المفضلة` : `إضافة ${product.name} إلى المفضلة`} aria-pressed={favorite}><Heart size={17} fill={favorite ? 'currentColor' : 'none'} strokeWidth={1.6} /></button>
    </div>
    <div className="product-info"><span className="product-kind">{product.kind}</span><button className="product-name" onClick={() => onOpen(product)}>{product.name}</button>
      <div className="product-bottom"><div className="price"><strong>{formatPrice(product.price)}</strong><span>دج</span>{product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</div><button className="add-button" aria-label={`عرض تفاصيل ${product.name} والتواصل معنا`} onClick={() => onOpen(product)}><ArrowUpLeft size={17} strokeWidth={1.5} /></button></div>
    </div>
  </article>;
}
