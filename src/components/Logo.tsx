interface LogoProps {
  onDark?: boolean;
}

export default function Logo({ onDark = true }: LogoProps) {
  return (
    <a href="#home" className="group flex items-center gap-3" aria-label="حبيب الزوالي — العودة إلى الأعلى">
      <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-gold-400/70 transition-colors duration-700 group-hover:border-gold-300">
        <span className="absolute inset-[3px] rounded-full border border-gold-400/25" />
        <span className="font-display text-[26px] font-semibold leading-none text-gold-300">ح</span>
      </span>
      <span className="flex flex-col">
        <span
          className={`font-display text-xl font-semibold leading-tight sm:text-[1.4rem] ${onDark ? 'text-ivory' : 'text-ink'}`}
        >
          حبيب الزوالي
        </span>
        <span className="font-latin text-[10px] tracking-[0.38em] text-gold-400">MODE HOMME</span>
      </span>
    </a>
  );
}
