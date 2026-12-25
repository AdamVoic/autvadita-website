import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MEDIA_ASSETS } from '../data/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { FadeReveal } from '../components/MotionPrimitives';
import { usePageSeo } from '../utils/seo';

export function AboutPage() {
  const { language, t } = useLanguage();

  usePageSeo({
    title:
      language === 'lt'
        ? 'Apie mus | UAB „Autvadita“ — BMW ir MINI servisas'
        : 'О нас | UAB „Autvadita“ — сервис BMW и MINI',
    description: t.about.pageSubtitle,
    path: '/apie-mus',
  });

  return (
    <div className="bg-[#090A0C] text-white">
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-24 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <FadeReveal className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9499A2]">
              {t.about.eyebrow}
            </p>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
              {t.about.pageTitle}
            </h1>
            <p className="text-base sm:text-lg text-[#B5BAC3] leading-relaxed max-w-2xl">
              {t.about.pageSubtitle}
            </p>
          </FadeReveal>
        </div>
      </section>

      <section className="bg-[#F5F5F7] text-[#090A0C]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-[600px] overflow-hidden bg-[#1B1E23]">
            <SafeImage
              src={MEDIA_ASSETS.aboutMechanic}
              alt={t.about.imgAlt}
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          </div>
          <div className="lg:col-span-6 px-5 sm:px-10 lg:px-16 py-20 lg:py-28 flex flex-col justify-center">
            <FadeReveal className="space-y-6 max-w-xl">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1]">
                {t.about.titleLine1} {t.about.titleLine2}
              </h2>
              <p className="text-base text-[#3D424D] leading-relaxed">{t.about.p1}</p>
              <p className="text-base text-[#3D424D] leading-relaxed">{t.about.p2}</p>
              <ul className="divide-y divide-[#090A0C]/10 border-t border-b border-[#090A0C]/10">
                {t.about.benefits.map((b) => (
                  <li key={b} className="py-3.5 flex items-center gap-3 text-sm font-medium">
                    <Check className="w-4 h-4 text-[#0066FF] shrink-0" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </FadeReveal>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-28 bg-[#111317] text-white border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          <FadeReveal className="space-y-4 border-t border-white/15 pt-8">
            <p className="font-mono text-xs text-[#6FA6FF]">01</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {t.about.dpfTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#B5BAC3] leading-relaxed">
              {t.about.dpfBody}
            </p>
          </FadeReveal>

          <FadeReveal delay={0.08} className="space-y-4 border-t border-white/15 pt-8">
            <p className="font-mono text-xs text-[#6FA6FF]">02</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {t.about.independentTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#B5BAC3] leading-relaxed">
              {t.about.independentBody}
            </p>
          </FadeReveal>
        </div>

        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mt-16 pt-12 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-lg font-medium text-white">{t.booking.title}</p>
          <Link
            to="/registracija"
            className="inline-flex items-center justify-center gap-2.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-semibold px-7 py-4 transition-colors"
          >
            <span>{t.hero.primaryCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
