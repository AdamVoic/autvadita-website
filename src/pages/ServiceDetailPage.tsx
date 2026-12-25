import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES } from '../data/services';
import { SafeImage } from '../components/SafeImage';
import { ServiceSchematic } from '../components/ServiceSchematic';
import { Accordion } from '../components/Accordion';
import { FadeReveal } from '../components/MotionPrimitives';
import { usePageSeo } from '../utils/seo';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();

  const service = SERVICES.find((s) => s.slug === slug);

  usePageSeo({
    title: service
      ? `${service.title[language]} | AUTVADITA`
      : t.notFound.title,
    description: service
      ? service.shortDescription[language]
      : t.notFound.body,
    path: service ? `/paslaugos/${service.slug}` : '/404',
  });

  if (!service) {
    return <NotFoundPage />;
  }

  const relatedServices = SERVICES.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );

  return (
    <div className="bg-[#090A0C] text-white">
      {/* Hero */}
      <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-24 border-b border-white/10 overflow-hidden bg-[#111317]">
        {service.image ? (
          <>
            <SafeImage
              src={service.image}
              alt={service.imageAlt[language]}
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-[#090A0C]/72 to-[#090A0C]/55" />
          </>
        ) : (
          <ServiceSchematic
            variant={service.schematic}
            className="absolute inset-0 w-full h-full opacity-75"
          />
        )}

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <Link
            to="/paslaugos"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#C2C6CE] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.services.detailBack}</span>
          </Link>

          <div className="max-w-3xl space-y-5">
            <p className="font-mono text-xs text-[#6FA6FF] tabular-nums">
              {service.number} · {t.services.eyebrow.replace(/^\d+\s*·\s*/, '')}
            </p>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] text-white">
              {service.title[language]}
            </h1>
            <p className="text-lg text-[#D0D4DC] leading-relaxed max-w-2xl">
              {service.shortDescription[language]}
            </p>
            <div className="pt-2">
              <Link
                to={`/registracija?service=${service.slug}`}
                className="group inline-flex items-center gap-3 bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-semibold px-7 py-4 transition-colors"
              >
                <span>{t.services.detailBookCta}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
          <div className="lg:col-span-7 space-y-12">
            <FadeReveal className="space-y-5 text-base sm:text-[17px] text-[#C7CBD3] leading-relaxed">
              {service.fullDescription[language].map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </FadeReveal>

            {/* Common symptoms */}
            <FadeReveal className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                {t.services.detailSymptomsTitle}
              </h2>
              <ul className="divide-y divide-white/10 border-t border-b border-white/10">
                {service.symptoms.map((sym, idx) => (
                  <li key={idx} className="py-4 flex items-start gap-3.5 text-sm sm:text-[15px] text-[#D4D7DD]">
                    <Check className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{sym[language]}</span>
                  </li>
                ))}
              </ul>
            </FadeReveal>

            {/* Service process */}
            <FadeReveal className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                {t.services.detailProcessTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {service.process.map((step, idx) => (
                  <div key={idx} className="border-t border-white/15 pt-5 space-y-2">
                    <span className="font-mono text-xs text-[#6FA6FF] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="text-lg font-semibold text-white">
                      {step.title[language]}
                    </h3>
                    <p className="text-sm text-[#B5BAC3] leading-relaxed">
                      {step.description[language]}
                    </p>
                  </div>
                ))}
              </div>
            </FadeReveal>

            {/* Service-specific FAQs */}
            {service.faqs.length > 0 && (
              <FadeReveal className="space-y-6 pt-4">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  {t.services.detailFaqTitle}
                </h2>
                <Accordion
                  tone="dark"
                  items={service.faqs.map((faq, idx) => ({
                    id: `${service.id}-faq-${idx}`,
                    question: faq.question[language],
                    answer: faq.answer[language],
                  }))}
                />
              </FadeReveal>
            )}
          </div>

          {/* Sticky sidebar CTA */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 bg-[#111317] border border-white/10 p-7 sm:p-9 space-y-6">
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                {t.services.detailBookCta}
              </h2>
              <p className="text-sm text-[#B5BAC3] leading-relaxed">
                {t.services.detailBookNote}
              </p>
              <p className="text-xs text-[#9499A2] leading-relaxed border-t border-white/10 pt-5">
                {t.services.noPricesNote}
              </p>
              <Link
                to={`/registracija?service=${service.slug}`}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-semibold py-4 px-6 transition-colors"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-20 bg-[#111317] border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              {t.services.detailRelatedTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/paslaugos/${rel.slug}`}
                  className="group border border-white/10 hover:border-[#0066FF] bg-[#090A0C] p-7 flex flex-col justify-between gap-8 transition-colors"
                >
                  <div className="space-y-3">
                    <span className="font-mono text-xs text-[#6FA6FF] tabular-nums">
                      {rel.number}
                    </span>
                    <h3 className="text-xl font-semibold text-white">{rel.title[language]}</h3>
                    <p className="text-sm text-[#B5BAC3] leading-relaxed">
                      {rel.shortDescription[language]}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-white group-hover:text-[#6FA6FF] transition-colors">
                    <span>{t.services.moreDetails}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
