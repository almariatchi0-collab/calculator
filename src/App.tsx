import { useEffect } from 'react';
import CalculatorSite from './calculator/CalculatorSite';
import StoreApp from './StoreApp';

// الصفحة الرئيسية: موقع الآلة الحاسبة. موقع المتجر السابق محفوظ ويُفتح بإضافة ?site=store إلى الرابط.
const isStore = () => new URLSearchParams(window.location.search).get('site') === 'store';

export default function App() {
  const store = isStore();
  useEffect(() => {
    document.title = store ? 'حبيب الزوالي | ملابس وأحذية رجالية | أناقتك، بأسلوبك' : 'الآلة الحاسبة | حسابات سريعة ودقيقة';
  }, [store]);
  return store ? <StoreApp /> : <CalculatorSite />;
}
