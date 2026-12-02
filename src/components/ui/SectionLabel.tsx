import type { ReactNode } from 'react';

interface SectionLabelProps {
  children: ReactNode;
  onDark?: boolean;
  center?: boolean;
}

export default function SectionLabel({ children, onDark = false, center = false }: SectionLabelProps) {
  const color = onDark ? 'text-gold-300' : 'text-gold-700';
  const line = onDark ? 'bg-gold-400/60' : 'bg-gold-600/50';
  return (
    <div
      className={`flex items-center gap-3 text-sm font-medium tracking-wide ${color} ${center ? 'justify-center' : ''}`}
    >
      <span className={`h-px w-10 ${line}`} />
      <span>{children}</span>
      {center && <span className={`h-px w-10 ${line}`} />}
    </div>
  );
}
