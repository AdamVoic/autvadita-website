interface BrandWordmarkProps {
  className?: string;
  size?: 'nav' | 'footer' | 'hero';
}

/**
 * Custom typographic AUTVADITA wordmark.
 * Intentionally avoids any BMW or MINI trademark logo geometry.
 */
export function BrandWordmark({ className = '', size = 'nav' }: BrandWordmarkProps) {
  const sizeStyles = {
    nav: 'text-[17px] sm:text-[18px] tracking-[0.26em] font-bold',
    hero: 'text-xs tracking-[0.34em] font-semibold',
    footer: 'text-3xl sm:text-5xl lg:text-6xl tracking-[0.22em] font-extrabold',
  }[size];

  return (
    <span className={`inline-flex items-center gap-2.5 uppercase whitespace-nowrap shrink-0 select-none ${sizeStyles} ${className}`}>
      <span
        aria-hidden="true"
        className={
          size === 'footer'
            ? 'inline-block w-8 sm:w-12 h-[3px] bg-[#0066FF] shrink-0'
            : size === 'hero'
              ? 'inline-block w-5 h-[1.5px] bg-[#0066FF] shrink-0'
              : 'inline-block w-4 h-[2px] bg-[#0066FF] shrink-0'
        }
      />
      <span>AUTVADITA</span>
    </span>
  );
}
