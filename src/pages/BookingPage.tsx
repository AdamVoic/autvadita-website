import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { BookingForm } from '../components/BookingForm';
import { FadeReveal } from '../components/MotionPrimitives';
import { usePageSeo } from '../utils/seo';
import { SERVICES } from '../data/services';

export function BookingPage() {
  const [params] = useSearchParams();
  const { language, t } = useLanguage();
  const requestedService = params.get('service') ?? '';
  const initialServiceSlug = SERVICES.some((service) => service.slug === requestedService) ? requestedService : '';

  usePageSeo({
    title:
      language === 'lt'
        ? 'Registracija į servisą | AUTVADITA'
        : 'Запись в сервис | AUTVADITA',
    description: t.booking.subtitle,
    path: '/registracija',
  });

  return (
    <div className="bg-[#090A0C] text-white pt-32 sm:pt-40 pb-24 sm:pb-32">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <FadeReveal className="max-w-2xl space-y-4 mb-12">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9499A2]">
            {t.booking.eyebrow}
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            {t.booking.title}
          </h1>
          <p className="text-base sm:text-lg text-[#B5BAC3] leading-relaxed">
            {t.booking.subtitle}
          </p>
        </FadeReveal>

        <div className="max-w-5xl">
          <BookingForm initialServiceSlug={initialServiceSlug} />
        </div>
      </div>
    </div>
  );
}
