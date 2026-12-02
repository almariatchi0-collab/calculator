import { Star } from 'lucide-react';

interface StarsProps {
  value: number;
  size?: number;
  className?: string;
}

/** RTL-aware star rating (fills from right to left, supports fractions). */
export default function Stars({ value, size = 16, className = '' }: StarsProps) {
  const dims = { width: size, height: size };
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-gold-400 ${className}`}
      role="img"
      aria-label={`التقييم ${value} من 5`}
    >
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <span key={i} className="relative inline-block" style={dims}>
            <Star className="absolute inset-0 opacity-30" style={dims} strokeWidth={1.5} />
            {fill > 0 && (
              <span className="absolute inset-y-0 right-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star className="absolute right-0 top-0 fill-current" style={dims} strokeWidth={1.5} />
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
