import { Gem, HeartHandshake, Sparkles, Wallet } from 'lucide-react';
import Reveal from './ui/Reveal';
import SectionLabel from './ui/SectionLabel';

const FEATURES = [
  {
    icon: Gem,
    title: 'جودة مختارة بعناية',
    text: 'ننتقي كل قطعة بعناية من حيث القماش والخياطة والتشطيب، لتدوم أناقتك طويلًا.',
  },
  {
    icon: Wallet,
    title: 'أسعار في متناول الجميع',
    text: 'لأن الأناقة حقٌّ للجميع، نحرص على أسعار عادلة — وهذا سرّ اسمنا «حبيب الزوالي».',
  },
  {
    icon: Sparkles,
    title: 'موديلات عصرية متجددة',
    text: 'تشكيلة تتجدد باستمرار لتواكب أحدث صيحات الموضة الرجالية في كل موسم.',
  },
  {
    icon: HeartHandshake,
    title: 'استقبال ومعاملة راقية',
    text: 'نستقبلكم بابتسامة، ونساعدكم في اختيار المقاس والإطلالة الأنسب لكم.',
  },
];

export default function Features() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <SectionLabel onDark center>
              لماذا نحن
            </SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-ivory sm:text-5xl">
              تجربة تسوّق تليق بك
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="group relative bg-ink transition-colors duration-700 hover:bg-ink-800">
              <span className="absolute right-0 top-0 h-px w-0 bg-gold-400 transition-all duration-700 group-hover:w-full" />
              <Reveal delay={i * 110} className="h-full p-8 sm:p-10">
                <span className="font-latin text-sm tracking-[0.3em] text-ivory/30 lining-nums">0{i + 1}</span>
                <span className="mt-6 grid size-14 place-items-center rounded-full border border-gold-400/40 text-gold-300 transition-colors duration-700 group-hover:bg-gold-400 group-hover:text-ink">
                  <f.icon className="size-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold text-ivory">{f.title}</h3>
                <p className="mt-3 leading-loose text-ivory/60">{f.text}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
