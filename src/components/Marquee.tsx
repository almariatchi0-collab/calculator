const ITEMS = [
  'بدلات رسمية',
  'قمصان أنيقة',
  'جاكيتات ومعاطف',
  'سراويل وجينز',
  'أحذية جلدية',
  'أحذية رياضية',
  'ملابس كاجوال',
  'إكسسوارات رجالية',
];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-b border-ink/10 bg-ivory-200 py-5 text-ink" aria-hidden="true">
      <div dir="ltr" className="marquee-track flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-10 pr-10">
            {ITEMS.map((t) => (
              <span key={t} className="flex items-center gap-10 whitespace-nowrap font-display text-xl sm:text-2xl">
                <span>{t}</span>
                <span className="text-sm text-gold-600">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-ivory-200 to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-ivory-200 to-transparent sm:w-32" />
    </div>
  );
}
