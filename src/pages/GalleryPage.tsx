import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_ITEMS } from '../data/services';
import { GalleryItem } from '../types';
import { SafeImage } from '../components/SafeImage';
import { LightboxModal } from '../components/LightboxModal';
import { FadeReveal } from '../components/MotionPrimitives';
import { usePageSeo } from '../utils/seo';

type Filter = 'all' | GalleryItem['category'];

export function GalleryPage() {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<Filter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  usePageSeo({
    title:
      language === 'lt'
        ? 'Galerija | AUTVADITA — BMW ir MINI servisas Vilniuje'
        : 'Галерея | AUTVADITA — сервис BMW и MINI в Вильнюсе',
    description: t.gallery.illustrativeNotice,
    path: '/galerija',
  });

  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: t.gallery.filterAll },
    { id: 'vehicles', label: t.gallery.filterVehicles },
    { id: 'diagnostics', label: t.gallery.filterDiagnostics },
    { id: 'engine', label: t.gallery.filterEngine },
    { id: 'details', label: t.gallery.filterDetails },
  ];

  const visibleItems =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);

  return (
    <div className="bg-[#090A0C] text-white pt-32 sm:pt-40 pb-24 sm:pb-32">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <FadeReveal className="max-w-3xl space-y-5 mb-10">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9499A2]">
            {t.gallery.eyebrow}
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            {t.gallery.title}
          </h1>
          <p className="text-sm sm:text-[15px] text-[#9499A2] leading-relaxed max-w-2xl">
            {t.gallery.illustrativeNotice}
          </p>
        </FadeReveal>

        <div className="flex flex-wrap gap-2 pb-10 mb-10 border-b border-white/10">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setFilter(item.id);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2.5 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                filter === item.id
                  ? 'bg-[#0066FF] border-[#0066FF] text-white'
                  : 'border-white/15 text-[#C2C6CE] hover:border-white/40 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {visibleItems.map((item, idx) => {
            const spanClass =
              filter === 'all' && (idx === 0 || idx === 5)
                ? 'lg:col-span-7 md:col-span-2 aspect-[16/10]'
                : filter === 'all'
                  ? 'lg:col-span-5 aspect-[4/3]'
                  : 'lg:col-span-6 aspect-[16/10]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden bg-[#111317] text-left cursor-pointer ${spanClass}`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.title[language]}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/88 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-[11px] text-[#C2C6CE]">{t.gallery.illustrativeTag}</p>
                    <h2 className="text-lg sm:text-xl font-medium text-white">
                      {item.title[language]}
                    </h2>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-white/80 group-hover:text-[#0066FF] transition-colors shrink-0" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <LightboxModal
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
