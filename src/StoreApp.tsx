import { useEffect, useState } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Collection from './components/Collection';
import StoreSections from './components/StoreSections';
import Modal from './components/Modal';
import OwnerPanel from './components/OwnerPanel';
import { FavoritesPanel, ProductDetail, SearchPanel } from './components/ShopPanels';
import { useLocalStorage } from './hooks/useLocalStorage';
import { internationalPhone, products as initialProducts, storeSettings } from './data';
import type { Category, Product, StoreSettings } from './types';

type Panel = 'search' | 'favorites' | 'owner' | 'product' | null;

export default function StoreApp() {
  const [products, setProducts] = useLocalStorage<Product[]>('hz-products-v1', initialProducts);
  const [storedSettings, setSettings] = useLocalStorage<StoreSettings>('hz-settings-v1', storeSettings);
  const settings: StoreSettings = { ...storeSettings, ...storedSettings };
  const [favorites, setFavorites] = useLocalStorage<string[]>('hz-favorites-v1', []);
  const [category, setCategory] = useState<Category>('all');
  const [panel, setPanel] = useState<Panel>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState('');

  useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(''), 3500); return () => clearTimeout(timer); }, [toast]);
  useEffect(() => { try { localStorage.removeItem('hz-cart-v1'); } catch { /* ignore */ } }, []);
  const showToast = (message: string) => setToast(message);
  const openProduct = (product: Product) => { setSelectedProduct(product); setPanel('product'); };
  const selectCategory = (value: Category) => { setCategory(value); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); };
  const toggleFavorite = (id: string) => { const exists = favorites.includes(id); setFavorites(current => exists ? current.filter(item => item !== id) : [...current, id]); showToast(exists ? 'أُزيل المنتج من المفضلة' : 'أُضيف المنتج إلى المفضلة'); };
  const saveProduct = (product: Product) => {
    const next = products.some(p => p.id === product.id) ? products.map(p => p.id === product.id ? { ...p, ...product } : p) : [product, ...products];
    try { localStorage.setItem('hz-products-v1', JSON.stringify(next)); setProducts(next); showToast('تم حفظ المنتج بنجاح'); return true; }
    catch { showToast('مساحة التخزين ممتلئة. احذف بعض الصور أو استخدم صورة أصغر.'); return false; }
  };
  const deleteProduct = (id: string) => { setProducts(current => current.filter(p => p.id !== id)); setFavorites(current => current.filter(item => item !== id)); showToast('تم حذف المنتج'); };
  const saveSettings = (next: StoreSettings) => { try { localStorage.setItem('hz-settings-v1', JSON.stringify(next)); setSettings(next); showToast('تم تحديث معلومات المتجر'); return true; } catch { showToast('تعذر حفظ الإعدادات في هذا المتصفح'); return false; } };
  const panelTitles = { search: 'ابحث عن أسلوبك', favorites: 'قائمة المفضلة', owner: 'لوحة المالك', product: 'تفاصيل المنتج' };

  return <div className="app" dir="rtl">
    <Header phone={settings.phone} favoritesCount={favorites.length} onSearch={() => setPanel('search')} onFavorites={() => setPanel('favorites')} onOwner={() => setPanel('owner')} onCategory={selectCategory} />
    <main><Hero phone={settings.phone} onCollection={() => selectCategory('all')} /><Collection products={products} category={category} onCategory={setCategory} favorites={favorites} onFavorite={toggleFavorite} onOpen={openProduct} /><StoreSections settings={settings} onCategory={selectCategory} onOwner={() => setPanel('owner')} onToast={showToast} /></main>
    <a className="floating-whatsapp" href={`https://wa.me/${internationalPhone(settings.phone)}?text=${encodeURIComponent('مرحباً، أود الاستفسار عن منتجات حبيب الزوالي.')}`} target="_blank" rel="noreferrer" aria-label="تواصل مع حبيب الزوالي عبر واتساب"><MessageCircle size={25} strokeWidth={1.6} /><span>تواصل معنا</span></a>
    {panel && <Modal title={panelTitles[panel]} onClose={() => setPanel(null)} wide={panel === 'owner' || panel === 'product'}>
      {panel === 'search' && <SearchPanel products={products} onOpen={openProduct} />}
      {panel === 'favorites' && <FavoritesPanel products={products} favorites={favorites} onFavorite={toggleFavorite} onOpen={openProduct} />}
      {panel === 'product' && selectedProduct && <ProductDetail key={selectedProduct.id} product={selectedProduct} favorite={favorites.includes(selectedProduct.id)} onFavorite={toggleFavorite} phone={settings.phone} />}
      {panel === 'owner' && <OwnerPanel products={products} settings={settings} onSave={saveProduct} onDelete={deleteProduct} onSettings={saveSettings} onToast={showToast} />}
    </Modal>}
    {toast && <div className="toast" role="status" aria-live="polite"><Check size={18} /><span>{toast}</span><button onClick={() => setToast('')} aria-label="إغلاق الإشعار"><X size={15} /></button></div>}
  </div>;
}
