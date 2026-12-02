import { ExternalLink, PenLine, Quote } from 'lucide-react';
import { LINKS, REVIEWS, STORE } from '../config';
import { GoogleIcon } from './ui/Icons';
import Reveal from './ui/Reveal';
import SectionLabel from './ui/SectionLabel';
import Stars from './ui/Stars';

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

export default function Reviews() {
  return (
    <section id="reviews" className="bg-ivory py-24 text-ink sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <SectionLabel center>آراء العملاء</SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              ثقة زبائننا هي رأس مالنا
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 leading-loose text-ink/60">آراء حقيقية من زبائننا على خرائط Google.</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {/* Rating summary */}
          <Reveal>
            <div className="flex h-full flex-col bg-ink p-8 text-ivory sm:p-10">
              <div className="flex items-center gap-3 text-sm text-ivory/70">
                <span className="grid size-9 place-items-center rounded-full bg-white">
                  <GoogleIcon className="size-5" />
                </span>
                تقييمات Google
              </div>
              <div className="mt-8 flex items-end gap-3">
                <span className="font-latin text-8xl font-semibold leading-[0.8] text-gold-300 lining-nums">
                  {STORE.rating}
                </span>
                <span className="pb-1 font-latin text-xl text-ivory/45 lining-nums">/ 5</span>
              </div>
              <Stars value={STORE.rating} size={20} className="mt-6" />
              <p className="mt-3 text-ivory/60">استنادًا إلى {STORE.reviewsCount} تقييمًا من الزبائن</p>
              <div className="mt-auto grid gap-3 pt-10">
                <a href={LINKS.reviews} target="_blank" rel="noopener noreferrer" className="btn btn-light w-full">
                  <ExternalLink /> كل التقييمات على Google
                </a>
                <a
                  href={LINKS.reviews}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold-outline w-full"
                >
                  <PenLine /> اكتب تقييمك
                </a>
              </div>
            </div>
          </Reveal>

          {/* Real reviews */}
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={(i + 1) * 120}>
              <figure className="flex h-full flex-col border border-ink/10 bg-ivory-100 p-8 transition-shadow duration-700 hover:shadow-[0_30px_60px_-30px_rgba(14,14,14,0.25)] sm:p-10">
                <Quote className="size-10 text-gold-600/70" strokeWidth={1.2} />
                <blockquote className="mt-6 flex-1 font-display text-2xl leading-relaxed text-ink">
                  «{r.text}»
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4 border-t border-ink/10 pt-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink font-latin text-lg text-gold-300">
                    {initials(r.name)}
                  </span>
                  <div>
                    <p className="font-semibold">
                      <bdi>{r.name}</bdi>
                    </p>
                    <p className="mt-0.5 text-sm text-ink/50">{r.meta} · Google</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
