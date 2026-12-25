import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const { language, t } = useLanguage();
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  const goPrev = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % items.length);
  };

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 48) {
      if (diff > 0) goPrev();
      else goNext();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[80] bg-[#090A0C]/96 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[language]}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between text-white shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs font-mono text-[#9499A2] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.gallery.closeLightbox}
              className="w-11 h-11 inline-flex items-center justify-center border border-white/20 text-white hover:border-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center image */}
          <div
            className="relative flex-1 flex items-center justify-center min-h-0 my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label={t.gallery.prevImage}
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-white/15 text-white hover:border-[#0066FF] hover:text-[#0066FF] transition-colors cursor-pointer mr-6 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-5xl w-full max-h-full flex items-center justify-center"
            >
              <SafeImage
                src={activeItem.image}
                alt={activeItem.title[language]}
                loading="eager"
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={goNext}
              aria-label={t.gallery.nextImage}
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-white/15 text-white hover:border-[#0066FF] hover:text-[#0066FF] transition-colors cursor-pointer ml-6 shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom caption & mobile nav */}
          <div
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/10 pt-4 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1">
              <p className="text-base font-medium text-white">{activeItem.title[language]}</p>
              <p className="text-xs text-[#9499A2]">{activeItem.caption[language]}</p>
            </div>

            <div className="flex sm:hidden items-center gap-3 self-end">
              <button
                type="button"
                onClick={goPrev}
                aria-label={t.gallery.prevImage}
                className="w-11 h-11 inline-flex items-center justify-center border border-white/20 text-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={t.gallery.nextImage}
                className="w-11 h-11 inline-flex items-center justify-center border border-white/20 text-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
