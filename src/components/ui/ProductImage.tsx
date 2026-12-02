import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { resolveImage } from '../../lib/utils';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function ProductImage({ src, alt, className = '' }: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const url = resolveImage(src);

  if (!url || failedSrc === src) {
    return (
      <div className={`grid place-items-center bg-ink-700 text-ivory/30 ${className}`}>
        <ImageOff className="size-8" />
      </div>
    );
  }

  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
