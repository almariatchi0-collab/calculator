import type { Product, Review, StoreSettings } from './types';

export const storeSettings: StoreSettings = {
  phone: '0551573054',
  address: 'أمام أوريدو، سوق الفلاح، طريق مونيا، برج بوعريريج',
  instagram: 'https://www.instagram.com/hbib_zawali34/',
  // رابط بحث مؤقت — يضع المالك رابط الصفحة الرسمية من لوحة المالك > معلومات المتجر
  facebook: 'https://www.facebook.com/search/top?q=%D8%AD%D8%A8%D9%8A%D8%A8%20%D8%A7%D9%84%D8%B2%D9%88%D8%A7%D9%84%D9%8A',
  pin: '1234',
};

export const mapUrl = 'https://www.google.com/maps/search/?api=1&query=3QF8%2BVPQ%2C+Bordj+Bou+Arreridj';
export const reviewsUrl = 'https://www.google.com/maps/search/?api=1&query=%D8%AD%D8%A8%D9%8A%D8%A8+%D8%A7%D9%84%D8%B2%D9%88%D8%A7%D9%84%D9%8A+Bordj+Bou+Arreridj';

export const heroImage = 'https://images.pexels.com/photos/30045518/pexels-photo-30045518.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1400&q=85';
export const storeImage = 'https://images.pexels.com/photos/3839432/pexels-photo-3839432.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000&q=85';

export const products: Product[] = [
  {
    id: 'black-hoodie', name: 'هودي أسود — Essential', category: 'clothing', kind: 'هودي / ستريت وير', price: 4500, oldPrice: 5500,
    image: 'https://images.pexels.com/photos/28701960/pexels-photo-28701960.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=850&q=85',
    imagePosition: 'center 35%', badge: 'الأكثر طلباً', sizes: ['S', 'M', 'L', 'XL', 'XXL'], isNew: false,
    description: 'قطعة أساسية لكل يوم. هودي بقصة مريحة وتفاصيل بسيطة، مثالي للإطلالات اليومية العصرية. تأكد من المقاس والتوفر عبر الاتصال بالمحل.',
  },
  {
    id: 'white-sneakers', name: 'سنيكرز أبيض — Urban', category: 'shoes', kind: 'أحذية رياضية', price: 8500,
    image: 'https://images.pexels.com/photos/12628400/pexels-photo-12628400.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=850&q=85',
    imagePosition: 'center', badge: 'جديد', sizes: ['40', '41', '42', '43', '44', '45'], isNew: true,
    description: 'تصميم نظيف ينسجم مع كل إطلالة. حذاء رياضي أبيض بخطوط عصرية ونعل مريح للحركة طوال اليوم. تواصل معنا لتأكيد المقاس المتوفر.',
  },
  {
    id: 'leather-jacket', name: 'جاكيت جلد — Black Edition', category: 'clothing', kind: 'جاكيت / إطلالة راقية', price: 9500,
    image: 'https://images.pexels.com/photos/5274322/pexels-photo-5274322.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=850&q=85',
    imagePosition: 'center 35%', badge: 'اختيارنا لك', sizes: ['M', 'L', 'XL', 'XXL'], isNew: true,
    description: 'جاكيت أسود بتفاصيل كلاسيكية وقصة عصرية. قطعة تمنح إطلالتك حضوراً مختلفاً وتناسب الخروج اليومي والمناسبات غير الرسمية.',
  },
  {
    id: 'black-sneakers', name: 'سنيكرز أسود — Street', category: 'shoes', kind: 'أحذية رياضية', price: 7500, oldPrice: 9000,
    image: 'https://images.pexels.com/photos/11559288/pexels-photo-11559288.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=850&q=85',
    imagePosition: 'center', sizes: ['39', '40', '41', '42', '43', '44'], isNew: false,
    description: 'حذاء رياضي أسود بخطوط جريئة وراحة تدوم. تصميم عملي للإطلالة اليومية، مع نعل مرن يناسب تنقلاتك.',
  },
  {
    id: 'white-tee', name: 'تيشيرت أبيض — Classic', category: 'clothing', kind: 'تيشيرت / أساسيات', price: 2800,
    image: 'https://images.pexels.com/photos/17858295/pexels-photo-17858295.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=850&q=85',
    imagePosition: 'center 30%', badge: 'جديد', sizes: ['S', 'M', 'L', 'XL'], isNew: true,
    description: 'تيشيرت أبيض بقصة كلاسيكية وقماش مريح. أساس كل إطلالة، سهل التنسيق مع الجينز أو السروال الرسمي.',
  },
  {
    id: 'high-top', name: 'سنيكرز — High Top', category: 'shoes', kind: 'أحذية رياضية / هاي توب', price: 8900,
    image: 'https://images.pexels.com/photos/20547378/pexels-photo-20547378.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=850&q=85',
    sizes: ['40', '41', '42', '43', '44'], isNew: true,
    description: 'حذاء عالي الرقبة بتصميم أبيض وأسود كلاسيكي. خيار مميز لمحبي الإطلالات الرياضية ذات الشخصية.',
  },
  {
    id: 'urban-jacket', name: 'جاكيت — Urban Layer', category: 'clothing', kind: 'جاكيت / ستريت وير', price: 6800,
    image: 'https://images.pexels.com/photos/15869825/pexels-photo-15869825.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=850&q=85',
    imagePosition: 'center 25%', sizes: ['M', 'L', 'XL'], isNew: false,
    description: 'طبقة خفيفة بتصميم عصري، مثالية للأيام المعتدلة. تفاصيل مدروسة وقصة تمنحك حرية الحركة.',
  },
  {
    id: 'monochrome-sneakers', name: 'سنيكرز — Monochrome', category: 'shoes', kind: 'أحذية رياضية', price: 7900,
    image: 'https://images.pexels.com/photos/12969390/pexels-photo-12969390.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=850&q=85',
    badge: 'جديد', sizes: ['40', '41', '42', '43', '44', '45'], isNew: true,
    description: 'تباين أبيض وأسود أنيق، مع تصميم رياضي يناسب إطلالتك اليومية. تواصل معنا لمعرفة المقاسات المتوفرة.',
  },
  {
    id: 'premium-hoodie', name: 'هودي رمادي — Comfort', category: 'clothing', kind: 'هودي / كاجوال', price: 5200,
    image: 'https://images.pexels.com/photos/9830117/pexels-photo-9830117.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=850&q=85',
    sizes: ['S', 'M', 'L', 'XL'], isNew: false,
    description: 'راحة عصرية بقصة فضفاضة وتفاصيل هادئة. هودي عملي يلائم أجواء الخريف والشتاء.',
  },
  {
    id: 'black-trainers', name: 'حذاء رياضي — Night', category: 'shoes', kind: 'أحذية رياضية', price: 6900,
    image: 'https://images.pexels.com/photos/12745055/pexels-photo-12745055.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=850&q=85',
    sizes: ['40', '41', '42', '43', '44'], isNew: false,
    description: 'حذاء أسود خفيف بتصميم رياضي وملمس مريح. اختيار عملي لإطلالة بسيطة ومتكاملة.',
  },
  {
    id: 'white-shirt', name: 'قميص أبيض — Signature', category: 'clothing', kind: 'قميص / كاجوال', price: 3800,
    image: 'https://images.pexels.com/photos/10106995/pexels-photo-10106995.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=850&q=85',
    sizes: ['M', 'L', 'XL', 'XXL'], isNew: false,
    description: 'قميص أبيض بقصة عصرية، مناسب للقاءات اليومية والمناسبات. قطعة كلاسيكية لا تغيب عن خزانتك.',
  },
  {
    id: 'street-look', name: 'طقم — Modern Street', category: 'clothing', kind: 'إطلالة كاملة', price: 11500,
    image: 'https://images.pexels.com/photos/2897522/pexels-photo-2897522.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=850&q=85',
    sizes: ['M', 'L', 'XL'], badge: 'إطلالة متكاملة', isNew: true,
    description: 'تنسيق عصري يجمع القطع الأساسية بتفاصيل متناسقة. اسألنا عن القطع والمقاسات المتوفرة في المحل.',
  },
];

export const reviews: Review[] = [
  { id: 1, name: 'Basset Merikhi', initials: 'BM', rating: 5, date: 'منذ 3 أسابيع', text: 'استقبال حسن ومعاملة طيبة. شكراً لكم.', source: 'Google' },
  { id: 2, name: 'Mouatssem Aboudjarad', initials: 'MA', rating: 5, date: 'منذ 5 أشهر', text: 'بارك الله في الشركة وورد وأصحابه، خير الشباب.', source: 'Google' },
  { id: 3, name: 'Razi Bekka', initials: 'RB', rating: 1, date: 'منذ 8 أشهر', text: 'خدمة سيئة. سألت عن مقاس 39 وأُخبرت بأنهم سينظفون الحذاء، لكن الرد كان جافاً. ليست هذه طريقة التعامل مع الزبائن.', source: 'Google' },
];

export const formatPrice = (price: number) => new Intl.NumberFormat('en-US').format(price);
export const formatPhone = (phone: string) => phone.replace(/\D/g, '').replace(/^(\d{4})(\d{2})(\d{2})(\d{2})$/, '$1 $2 $3 $4');
export const internationalPhone = (phone: string) => `213${phone.replace(/\D/g, '').replace(/^0/, '').replace(/^213/, '')}`;
