import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Cpu,
  ExternalLink,
  ShieldCheck,
  Star,
  Phone,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MEDIA_ASSETS, SITE_CONFIG } from '../data/siteConfig';
import { GALLERY_ITEMS, GENERAL_FAQS, SERVICES } from '../data/services';
import { SafeImage } from '../components/SafeImage';
import { ServiceSchematic } from '../components/ServiceSchematic';
import { BrandWordmark } from '../components/BrandWordmark';
import { FadeReveal } from '../components/MotionPrimitives';
import { BookingForm } from '../components/BookingForm';
import { Accordion } from '../components/Accordion';
import { LightboxModal } from '../components/LightboxModal';
import { ContactSectionContent } from '../components/ContactMapEmbed';
import { usePageSeo } from '../utils/seo';
import { ServiceFinder } from '../components/ServiceFinder';
import { WorkshopStatus } from '../components/WorkshopStatus';

const TRUST_ICONS = [ShieldCheck, Cpu, Award, Star];

export function HomePage() {
  const { language, t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const cinematicRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const reviewTrackRef = useRef<HTMLDivElement>(null);

  usePageSeo({
    title: t.meta.homeTitle,
    description: t.meta.homeDescription,
    path: '/',
  });

  // Subtle parallax on cinematic full-width section
  const { scrollYProgress: cinematicProgress } = useScroll({
    target: cinematicRef,
    offset: ['start end', 'end start'],
  });
  const cinematicY = useTransform(cinematicProgress, [0, 1], ['-6%', '6%']);

  // Animated connecting line across process steps
  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleX = useTransform(processProgress, [0, 1], [0, 1]);

  const scrollReviews = (dir: -1 | 1) => {
    if (!reviewTrackRef.current) return;
    reviewTrackRef.current.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[min(820px,100svh)] flex flex-col justify-end lg:justify-center bg-[#090A0C] overflow-hidden hero-stage">
        {/* Background cinematic photograph */}
        <div className="absolute inset-0 hero-image-panel">
          <SafeImage
            src={MEDIA_ASSETS.heroWorkshop}
            alt={t.hero.heroImgAlt}
            loading="eager"
            className="w-full h-full object-cover object-[68%_center] sm:object-[72%_center] lg:object-right hero-zoom"
          />
          {/* Measured dark scrims for strong editorial legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#090A0C]/95 via-[#090A0C]/65 to-[#090A0C]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-transparent to-[#090A0C]/45" />
        </div>

        {/* Hero Foreground */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 hero-content lg:py-32">
          <div className="max-w-2xl space-y-5 sm:space-y-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#C2C6CE]"
            >
              <span className="h-0.5 w-7 bg-[#3985FF] shrink-0" aria-hidden="true" />
              {t.hero.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.45rem,5.4vw,5rem)] font-bold tracking-[-0.045em] leading-[1.04] text-white"
            >
              <span className="block">{t.hero.titleLine1}</span>
              <span className="block">{t.hero.titleLine2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[#C7CBD3] leading-relaxed max-w-[540px]"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#registracija"
                className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-semibold px-6 py-4 transition-colors whitespace-nowrap"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#paslaugos"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 hover:border-white text-white text-sm font-medium px-6 py-4 transition-colors whitespace-nowrap"
              >
                <span>{t.hero.secondaryCta}</span>
              </a>
              <a href={SITE_CONFIG.phonePrimaryHref} className="hidden lg:inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 hover:border-white text-white text-sm font-semibold px-5 py-4 transition-colors">
                <Phone className="w-4 h-4" aria-hidden="true" /> {language === 'lt' ? 'Skambinti' : 'Позвонить'}
              </a>
            </motion.div>

            {/* Clickable Google Rating (unboxed clean metadata) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="pt-2"
            >
              <a
                href={SITE_CONFIG.googleRating.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 text-white/90 hover:text-white transition-colors"
              >
                <span className="inline-flex items-center gap-1 text-[#F5B942]" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </span>
                <span className="text-sm font-semibold tabular-nums">
                  {language === 'lt'
                    ? SITE_CONFIG.googleRating.scoreDisplayLt
                    : SITE_CONFIG.googleRating.scoreDisplayRu}{' '}
                  / {SITE_CONFIG.googleRating.scoreOutOf}
                </span>
                <span className="text-white/25" aria-hidden="true">
                  ·
                </span>
                <span className="text-sm text-[#C2C6CE] group-hover:text-white transition-colors tabular-nums inline-flex items-center gap-1.5">
                  <span>
                    {SITE_CONFIG.googleRating.reviewCountDisplay} {t.hero.ratingLabel}
                  </span>
                  <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                </span>
              </a>
            </motion.div>
          </div>
        </div>

        <div className="relative z-10 mx-5 mt-5 mb-20 sm:mx-8 lg:absolute lg:right-12 lg:bottom-10 lg:mx-0 lg:my-0">
          <WorkshopStatus />
        </div>

        {/* Minimalist scroll indicator */}
        <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <a
            href="#privalumai"
            aria-label={t.hero.scrollLabel}
            className="flex flex-col items-center gap-2 text-[#9499A2] hover:text-white transition-colors"
          >
            <span className="text-[10px] tracking-[0.22em] uppercase">{t.hero.scrollLabel}</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 2. TRUST SECTION */}
      <section id="privalumai" className="bg-[#111317] border-t border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {t.trust.items.map((item, idx) => {
              const Icon = TRUST_ICONS[idx] ?? ShieldCheck;
              return (
                <FadeReveal key={item.num} delay={idx * 0.06} className="py-9 sm:py-11 sm:px-6 lg:px-8 first:sm:pl-0 last:lg:pr-0">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-[#6FA6FF] tabular-nums">{item.num}</span>
                    <Icon className="w-4 h-4 text-[#9499A2] stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <h2 className="text-[15px] font-semibold text-white tracking-tight leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#9499A2] mt-2 leading-relaxed">{item.subtitle}</p>
                </FadeReveal>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceFinder />

      {/* 3. SERVICES SECTION (Dark editorial asymmetric grid) */}
      <section id="paslaugos" className="bg-[#090A0C] py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <FadeReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-16">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9499A2]">
                {t.services.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-white">
                <span className="block">{t.services.titleLine1}</span>
                <span className="block">{t.services.titleLine2}</span>
              </h2>
              <p className="text-base text-[#B5BAC3] leading-relaxed max-w-xl">
                {t.services.subtitle}
              </p>
            </div>

            <Link
              to="/paslaugos"
              className="group self-start lg:self-auto inline-flex items-center gap-2.5 text-sm font-medium text-white border-b border-white/30 hover:border-[#0066FF] pb-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.services.allServicesBtn}</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </FadeReveal>

          {/* Editorial Asymmetric Grid: Marquee photo tiles + clean precision schematic tiles */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-px bg-white/10 border border-white/10">
            {SERVICES.map((service) => {
              const spanClass =
                service.featuredSpan === 'wide'
                  ? 'lg:col-span-8 md:col-span-2'
                  : 'lg:col-span-4';

              const hasPhoto = Boolean(service.image);

              return (
                <Link
                  key={service.id}
                  to={`/paslaugos/${service.slug}`}
                  className={`group relative overflow-hidden bg-[#111317] flex flex-col justify-between min-h-[290px] sm:min-h-[330px] ${
                    hasPhoto ? 'sm:min-h-[380px]' : ''
                  } ${spanClass}`}
                >
                  {/* Visual layer */}
                  {service.image ? (
                    <>
                      <SafeImage
                        src={service.image}
                        alt={service.imageAlt[language]}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/92 via-[#090A0C]/45 to-[#090A0C]/20 transition-opacity duration-300 group-hover:opacity-90" />
                    </>
                  ) : (
                    <ServiceSchematic
                      variant={service.schematic}
                      className="absolute inset-0 w-full h-full"
                    />
                  )}

                  {/* Top index + arrow */}
                  <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.12em] text-white/80 tabular-nums">
                      {service.number}
                    </span>
                    <span className="w-9 h-9 inline-flex items-center justify-center border border-white/20 text-white/80 group-hover:bg-[#0066FF] group-hover:border-[#0066FF] group-hover:text-white transition-all duration-200">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Bottom copy */}
                  <div className="relative z-10 p-6 sm:p-8 space-y-2.5 max-w-xl">
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                      {service.title[language]}
                    </h3>
                    <p className="text-sm text-[#C7CBD3] leading-relaxed line-clamp-2">
                      {service.shortDescription[language]}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ABOUT US SPLIT SECTION (Alternating crisp light surface #F5F5F7) */}
      <section className="bg-[#F5F5F7] text-[#090A0C]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left authentic editorial photograph */}
          <div className="lg:col-span-6 relative min-h-[360px] sm:min-h-[480px] lg:min-h-[640px] overflow-hidden bg-[#1B1E23]">
            <SafeImage
              src={MEDIA_ASSETS.aboutMechanic}
              alt={t.about.imgAlt}
              className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
            />
          </div>

          {/* Right narrative */}
          <div className="lg:col-span-6 px-5 sm:px-10 lg:px-16 xl:px-20 py-20 lg:py-28 flex flex-col justify-center">
            <FadeReveal className="space-y-7 max-w-xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#555B66]">
                {t.about.eyebrow}
              </p>

              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#090A0C]">
                <span className="block">{t.about.titleLine1}</span>
                <span className="block">{t.about.titleLine2}</span>
              </h2>

              <div className="space-y-4 text-[15px] sm:text-base text-[#3D424D] leading-relaxed">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
              </div>

              <ul className="divide-y divide-[#090A0C]/10 border-t border-b border-[#090A0C]/10 pt-0">
                {t.about.benefits.map((benefit) => (
                  <li key={benefit} className="py-3.5 flex items-center gap-3 text-sm font-medium text-[#090A0C]">
                    <Check className="w-4 h-4 text-[#0066FF] shrink-0" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  to="/apie-mus"
                  className="group inline-flex items-center gap-2.5 bg-[#090A0C] hover:bg-[#0066FF] text-white text-sm font-semibold px-7 py-4 transition-colors"
                >
                  <span>{t.about.cta}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </FadeReveal>
          </div>
        </div>
      </section>

      {/* 5. CINEMATIC FULL-WIDTH SECTION (Subtle parallax) */}
      <section
        ref={cinematicRef}
        className="relative h-[70svh] min-h-[460px] max-h-[780px] bg-[#090A0C] overflow-hidden flex items-center"
      >
        <motion.div style={{ y: cinematicY }} className="absolute -inset-y-12 inset-x-0">
          <SafeImage
            src={MEDIA_ASSETS.cinematicHeadlight}
            alt={t.cinematic.imgAlt}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090A0C]/88 via-[#090A0C]/55 to-[#090A0C]/25" />
        </motion.div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
          <BrandWordmark size="hero" className="text-[#C2C6CE]" />
          <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-bold tracking-[-0.03em] leading-[0.98] text-white">
            <span className="block">{t.cinematic.line1}</span>
            <span className="block text-white/90">{t.cinematic.line2}</span>
            <span className="block text-white/75">{t.cinematic.line3}</span>
          </h2>
        </div>
      </section>

      {/* 6. HOW IT WORKS (Light section #FFFFFF with animated scroll line) */}
      <section ref={processRef} className="bg-white text-[#090A0C] py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <FadeReveal className="max-w-2xl space-y-4 mb-16 sm:mb-20">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#555B66]">
              {t.process.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
              {t.process.title}
            </h2>
            <p className="text-base text-[#4A505C]">{t.process.subtitle}</p>
          </FadeReveal>

          <div className="relative">
            {/* Animated horizontal connecting line (desktop) */}
            <div className="hidden lg:block h-px w-full bg-[#090A0C]/10 mb-10 relative overflow-hidden">
              <motion.div
                style={{ scaleX: lineScaleX, transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#0066FF]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
              {t.process.steps.map((step, idx) => (
                <FadeReveal key={step.num} delay={idx * 0.08} className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-medium text-[#0066FF] tabular-nums">
                      {step.num}
                    </span>
                    <span className="h-px flex-1 bg-[#090A0C]/12 lg:hidden" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#090A0C]">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#4A505C] leading-relaxed">
                    {step.desc}
                  </p>
                </FadeReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER REVIEWS (Verified Google Rating summary — NO fake reviews!) */}
      <section className="bg-[#111317] text-white py-24 sm:py-32 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-14 border-b border-white/10">
            <FadeReveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9499A2]">
                {t.reviews.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
                {t.reviews.title}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#B5BAC3] leading-relaxed max-w-lg">
                {t.reviews.verifiedNoteBody}
              </p>
            </FadeReveal>

            <FadeReveal delay={0.08} className="lg:col-span-6 flex flex-col sm:flex-row sm:items-end justify-between gap-8 lg:justify-end">
              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl sm:text-7xl font-bold tracking-tight tabular-nums">
                    {language === 'lt'
                      ? SITE_CONFIG.googleRating.scoreDisplayLt
                      : SITE_CONFIG.googleRating.scoreDisplayRu}
                  </span>
                  <span className="text-2xl text-[#9499A2] tabular-nums">
                    / {SITE_CONFIG.googleRating.scoreOutOf}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[#F5B942]" aria-label="4.8 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-sm text-[#C2C6CE] tabular-nums">
                  {SITE_CONFIG.googleRating.reviewCountDisplay} {t.reviews.summarySub}
                </p>
              </div>

              <a
                href={SITE_CONFIG.googleRating.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start sm:self-end inline-flex items-center gap-2.5 bg-white text-[#090A0C] hover:bg-[#0066FF] hover:text-white text-sm font-semibold px-6 py-3.5 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.reviews.readAllBtn}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </FadeReveal>
          </div>

          {/* Horizontally scrollable verified info cards */}
          <div className="pt-10">
            <div className="flex items-center justify-between mb-6">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9499A2]">
                {t.reviews.verifiedNoteTitle}
              </p>
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollReviews(-1)}
                  aria-label="Previous"
                  className="w-9 h-9 border border-white/15 hover:border-white inline-flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollReviews(1)}
                  aria-label="Next"
                  className="w-9 h-9 border border-white/15 hover:border-white inline-flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={reviewTrackRef}
              className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
            >
              {t.reviews.cards.map((card, idx) => (
                <a
                  key={card.title}
                  href={SITE_CONFIG.googleRating.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="snap-start shrink-0 w-[85vw] sm:w-[400px] lg:flex-1 bg-[#181B21] border border-white/10 hover:border-[#0066FF] p-7 sm:p-8 flex flex-col justify-between gap-8 transition-colors group"
                >
                  <div className="space-y-4">
                    <span className="font-mono text-xs text-[#6FA6FF] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="text-lg font-semibold text-white tracking-tight">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#B5BAC3] leading-relaxed">{card.body}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-white group-hover:text-[#6FA6FF] transition-colors">
                    <span>{card.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. GALLERY PREVIEW (Asymmetric editorial layout with illustrative labels) */}
      <section className="bg-[#090A0C] text-white py-24 sm:py-32 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <FadeReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9499A2]">
                {t.gallery.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
                {t.gallery.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#9499A2] leading-relaxed max-w-xl">
                {t.gallery.illustrativeNotice}
              </p>
            </div>
            <Link
              to="/galerija"
              className="group self-start lg:self-auto inline-flex items-center gap-2.5 text-sm font-medium text-white border-b border-white/30 hover:border-[#0066FF] pb-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.gallery.viewAllBtn}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </FadeReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
            {GALLERY_ITEMS.map((item, idx) => {
              const spanClass =
                idx === 0 || idx === 5
                  ? 'lg:col-span-7 md:col-span-2 aspect-[16/10]'
                  : 'lg:col-span-5 aspect-[4/3]';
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C]/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-[11px] text-[#B5BAC3]">{t.gallery.illustrativeTag}</p>
                      <p className="text-base sm:text-lg font-medium text-white">
                        {item.title[language]}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/75 group-hover:text-[#0066FF] transition-colors shrink-0" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. ONLINE APPOINTMENT REGISTRATION */}
      <section
        id="registracija"
        className="bg-[#111317] text-white py-24 sm:py-32 border-t border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <FadeReveal className="max-w-2xl space-y-4 mb-12">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9499A2]">
              {t.booking.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
              {t.booking.title}
            </h2>
            <p className="text-base text-[#B5BAC3] leading-relaxed">{t.booking.subtitle}</p>
          </FadeReveal>

          <div className="max-w-5xl">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* 10. FAQ ACCORDION (Crisp light section #F5F5F7) */}
      <section className="bg-[#F5F5F7] text-[#090A0C] py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <FadeReveal className="lg:col-span-4 space-y-5">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#555B66]">
                {t.faq.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1]">
                {t.faq.title}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#4A505C] leading-relaxed">
                {t.faq.subtitle}
              </p>
              <Link
                to="/duk"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#090A0C] border-b border-[#090A0C]/30 hover:border-[#0066FF] pb-1 transition-colors"
              >
                <span>{t.faq.allFaqBtn}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </FadeReveal>

            <div className="lg:col-span-8">
              <Accordion
                tone="light"
                items={GENERAL_FAQS.map((f) => ({
                  id: f.id,
                  question: f.question[language],
                  answer: f.answer[language],
                }))}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11. CONTACT SECTION (Dark #090A0C with Google Maps embed) */}
      <section id="kontaktai" className="bg-[#090A0C] text-white py-24 sm:py-32">
        <ContactSectionContent />
      </section>

      <LightboxModal
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
