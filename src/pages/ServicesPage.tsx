import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES } from '../data/services';
import { ServiceCategory } from '../types';
import { SafeImage } from '../components/SafeImage';
import { ServiceSchematic } from '../components/ServiceSchematic';
import { FadeReveal } from '../components/MotionPrimitives';
import { usePageSeo } from '../utils/seo';

export function ServicesPage() {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<ServiceCategory>('all');

  usePageSeo({
    title:
      language === 'lt'
        ? 'Paslaugos | BMW ir MINI remontas Vilniuje — AUTVADITA'
        : 'Услуги | Ремонт BMW и MINI в Вильнюсе — AUTVADITA',
    description: t.services.subtitle,
    path: '/paslaugos',
  });

  const filters: { id: ServiceCategory; label: string }[] = [
    { id: 'all', label: t.services.filterAll },
    { id: 'diagnostics', label: t.services.filterDiagnostics },
    { id: 'mechanical', label: t.services.filterMechanical },
    { id: 'electronics', label: t.services.filterElectronics },
    { id: 'maintenance', label: t.services.filterMaintenance },
  ];

  const visibleServices =
    filter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === filter);

  return (
    <div className="bg-[#090A0C] text-white pt-32 sm:pt-40 pb-24 sm:pb-32">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <FadeReveal className="max-w-3xl space-y-5 mb-12">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9499A2]">
            {t.services.eyebrow}
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            {t.services.titleLine1} {t.services.titleLine2}
          </h1>
          <p className="text-base sm:text-lg text-[#B5BAC3] leading-relaxed">
            {t.services.subtitle}
          </p>
        </FadeReveal>

        {/* Functional category filter buttons */}
        <div
          role="group"
          aria-label={t.nav.services}
          className="flex flex-wrap gap-2 pb-10 mb-10 border-b border-white/10"
        >
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-4 py-2.5 text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filter === item.id
                  ? 'bg-[#0066FF] border-[#0066FF] text-white'
                  : 'border-white/15 text-[#C2C6CE] hover:border-white/40 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {visibleServices.map((service) => (
            <Link
              key={service.id}
              to={`/paslaugos/${service.slug}`}
              className="group relative overflow-hidden bg-[#111317] flex flex-col justify-between min-h-[340px]"
            >
              {service.image ? (
                <>
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt[language]}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/92 via-[#090A0C]/50 to-[#090A0C]/20" />
                </>
              ) : (
                <ServiceSchematic
                  variant={service.schematic}
                  className="absolute inset-0 w-full h-full"
                />
              )}

              <div className="relative z-10 p-6 sm:p-7 flex items-center justify-between">
                <span className="font-mono text-xs text-white/80 tabular-nums">
                  {service.number}
                </span>
                <span className="w-9 h-9 border border-white/20 inline-flex items-center justify-center text-white/80 group-hover:bg-[#0066FF] group-hover:border-[#0066FF] transition-colors">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <div className="relative z-10 p-6 sm:p-7 space-y-2">
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                  {service.title[language]}
                </h2>
                <p className="text-sm text-[#C7CBD3] leading-relaxed">
                  {service.shortDescription[language]}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-10 text-xs sm:text-sm text-[#9499A2] max-w-2xl">
          {t.services.noPricesNote}
        </p>
      </div>
    </div>
  );
}
