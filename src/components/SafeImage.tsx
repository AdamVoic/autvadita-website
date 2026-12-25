import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  style?: React.CSSProperties;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  style,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1B1E23] via-[#111317] to-[#090A0C] text-[#9499A2] px-6 text-center ${className}`}
      >
        <Wrench className="w-7 h-7 stroke-[1.25] mb-3 text-white/40" aria-hidden="true" />
        <span className="text-xs tracking-wide max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}
