import { MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { FadeReveal } from '../components/MotionPrimitives';
import { usePageSeo } from '../utils/seo';

export function ParkingPage() {
  const { language, t } = useLanguage();

  usePageSeo({
    title: `${t.parking.title} | AUTVADITA`,
    description: t.parking.subtitle,
    path: '/autvadita-parking',
  });

  return (
    <div className="bg-[#090A0C] text-white pt-32 sm:pt-40 pb-24 sm:pb-32">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        <FadeReveal className="max-w-3xl space-y-5">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9499A2]">
            {t.parking.eyebrow}
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            {t.parking.title}
          </h1>
          <p className="text-base sm:text-lg text-[#B5BAC3] leading-relaxed">
            {t.parking.subtitle}
          </p>
        </FadeReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/10 pt-12">
          {t.parking.features.map((feat, idx) => (
            <div key={feat.title} className="bg-[#111317] border border-white/10 p-8 space-y-4">
              <span className="font-mono text-xs text-[#6FA6FF] tabular-nums">0{idx + 1}</span>
              <h2 className="text-xl font-semibold text-white">{feat.title}</h2>
              <p className="text-sm text-[#B5BAC3] leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl space-y-4 text-base text-[#C7CBD3] leading-relaxed">
          <p>{t.parking.body1}</p>
          <p>{t.parking.body2}</p>
        </div>

        <div className="bg-[#111317] border border-white/10 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 text-sm">
            <p className="inline-flex items-center gap-2 text-white font-medium">
              <MapPin className="w-4 h-4 text-[#0066FF]" aria-hidden="true" />
              <span>{SITE_CONFIG.parkingAddress[language]}</span>
            </p>
            <p className="text-[#9499A2]">{t.parking.contactNote}</p>
          </div>
          <a
            href={SITE_CONFIG.phonePrimaryHref}
            className="inline-flex items-center justify-center gap-2 bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-semibold px-6 py-3.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{SITE_CONFIG.phonePrimary}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
