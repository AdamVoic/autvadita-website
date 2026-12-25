import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { getVilniusOpenStatus } from '../utils/businessHours';

export function ContactSectionContent({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' }) {
  const { language, t } = useLanguage();
  const [status, setStatus] = useState(() => getVilniusOpenStatus());

  useEffect(() => {
    const id = window.setInterval(() => {
      setStatus(getVilniusOpenStatus());
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const Heading = headingAs;

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        {/* Left: Real business contact details */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <div className="space-y-6">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9499A2]">
              {t.contact.eyebrow}
            </p>
            <Heading className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-white">
              {t.contact.title}
            </Heading>
            <p className="text-base text-[#B5BAC3] leading-relaxed max-w-md">
              {t.contact.subtitle}
            </p>

            {/* Live Vilnius open/closed status (text + monochrome icon, no decorative pulsing dot) */}
            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <Clock className="w-4 h-4 text-[#0066FF]" aria-hidden="true" />
              <span className="font-medium text-white">
                {status.isOpen ? t.contact.openNow : t.contact.closedNow}
              </span>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <span className="text-[#9499A2] tabular-nums">
                {status.timeFormatted} ({t.contact.vilniusTimeLabel})
              </span>
            </div>
          </div>

          <div className="divide-y divide-white/10 border-t border-b border-white/10">
            <div className="py-4 flex items-start justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.12em] text-[#9499A2] pt-1">
                {t.contact.addressLabel}
              </span>
              <span className="text-sm sm:text-[15px] text-white text-right">
                {language === 'lt' ? SITE_CONFIG.address.fullLt : SITE_CONFIG.address.fullRu}
              </span>
            </div>
            <div className="py-4 flex items-start justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.12em] text-[#9499A2] pt-1">
                {t.contact.phoneLabel}
              </span>
              <div className="text-right space-y-1 tabular-nums">
                <a
                  href={SITE_CONFIG.phonePrimaryHref}
                  className="block text-sm sm:text-[15px] font-medium text-white hover:text-[#6FA6FF] transition-colors"
                >
                  {SITE_CONFIG.phonePrimary}
                </a>
                <a
                  href={SITE_CONFIG.phoneSecondaryHref}
                  className="block text-xs text-[#9499A2] hover:text-white transition-colors"
                >
                  {SITE_CONFIG.phoneSecondary}
                </a>
              </div>
            </div>
            <div className="py-4 flex items-start justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.12em] text-[#9499A2] pt-1">
                {t.contact.emailLabel}
              </span>
              <a
                href={SITE_CONFIG.emailHref}
                className="text-sm sm:text-[15px] text-white hover:text-[#6FA6FF] transition-colors text-right"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
            <div className="py-4 flex items-start justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.12em] text-[#9499A2] pt-1">
                {t.contact.hoursLabel}
              </span>
              <div className="text-right text-sm text-white space-y-0.5 tabular-nums">
                <p>
                  {language === 'lt'
                    ? SITE_CONFIG.workingHours.weekdaysLt
                    : SITE_CONFIG.workingHours.weekdaysRu}
                </p>
                <p className="text-[#9499A2]">
                  {language === 'lt'
                    ? SITE_CONFIG.workingHours.weekendLt
                    : SITE_CONFIG.workingHours.weekendRu}
                </p>
              </div>
            </div>
            <div className="py-4 flex items-start justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.12em] text-[#9499A2] pt-1">
                {t.contact.detailsLabel}
              </span>
              <div className="text-right text-xs text-[#B5BAC3] space-y-1 tabular-nums">
                <p className="text-white text-sm font-medium">{SITE_CONFIG.legalName}</p>
                <p>
                  {t.contact.companyCodeLabel}: {SITE_CONFIG.companyCode}
                </p>
                <p>
                  {t.contact.vatCodeLabel}: {SITE_CONFIG.vatCode}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={SITE_CONFIG.phonePrimaryHref}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-5 border border-white/20 text-sm font-medium text-white hover:border-white transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{t.contact.callBtn}</span>
            </a>
            <a
              href={SITE_CONFIG.emailHref}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-5 border border-white/20 text-sm font-medium text-white hover:border-white transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{t.contact.emailBtn}</span>
            </a>
            <a
              href={SITE_CONFIG.googleRating.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3.5 px-5 border border-white/20 text-sm font-medium text-white hover:border-white transition-colors"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>{t.contact.directionsBtn}</span>
            </a>
            <Link
              to="/registracija"
              className="inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#0066FF] hover:bg-[#0052CC] text-sm font-semibold text-white transition-colors"
            >
              <span>{t.contact.bookBtn}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: Interactive Google Maps embed */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="relative w-full min-h-[380px] lg:flex-1 bg-[#111317] border border-white/10 overflow-hidden">
            <iframe
              title="UAB Autvadita — Sietyno g. 8E, Vilnius"
              src={SITE_CONFIG.googleRating.embedUrl}
              className="w-full h-full min-h-[380px] border-0 grayscale contrast-110 brightness-90"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              href={SITE_CONFIG.googleRating.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 right-4 sm:right-auto bg-[#090A0C]/92 backdrop-blur-sm border border-white/15 px-4 py-3 flex items-center gap-3 hover:border-[#0066FF] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#0066FF] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-white truncate">{SITE_CONFIG.legalName}</p>
                <p className="text-xs text-[#9499A2] truncate">{SITE_CONFIG.address.street}, {SITE_CONFIG.address.city}</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#9499A2] shrink-0 ml-2" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
