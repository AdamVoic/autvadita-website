import { Link } from 'react-router-dom';
import { ArrowUp, Phone } from 'lucide-react';
import { BrandWordmark } from './BrandWordmark';
import { useLanguage } from '../context/LanguageContext';
import { useCookieConsent } from '../context/CookieConsentContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { SERVICES } from '../data/services';

export function Footer() {
  const { language, t } = useLanguage();
  const { openSettings } = useCookieConsent();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090A0C] text-white border-t border-white/10 pb-20 xl:pb-0">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24 pb-12">
        {/* Large brand wordmark row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div className="space-y-4 max-w-md">
            <Link to="/" className="inline-block text-white hover:opacity-90 transition-opacity">
              <BrandWordmark size="footer" />
            </Link>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#9499A2]">
              {t.footer.description}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="self-start md:self-auto inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#C2C6CE] hover:text-white transition-colors py-2 cursor-pointer"
          >
            <span>{t.footer.backToTop}</span>
            <span className="w-8 h-8 border border-white/20 inline-flex items-center justify-center hover:border-[#0066FF] hover:text-[#0066FF] transition-colors">
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-14 border-b border-white/10">
          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9499A2]">
              {t.footer.navHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#E5E7EB] hover:text-white transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/paslaugos" className="text-[#E5E7EB] hover:text-white transition-colors">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/apie-mus" className="text-[#E5E7EB] hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/galerija" className="text-[#E5E7EB] hover:text-white transition-colors">
                  {t.nav.gallery}
                </Link>
              </li>
              <li>
                <Link to="/duk" className="text-[#E5E7EB] hover:text-white transition-colors">
                  {t.nav.faq}
                </Link>
              </li>
              <li>
                <Link to="/kontaktai" className="text-[#E5E7EB] hover:text-white transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link to="/registracija" className="text-[#0066FF] hover:text-white transition-colors">
                  {t.nav.book}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9499A2]">
              {t.footer.servicesHeading}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/paslaugos/${service.slug}`}
                    className="text-[#E5E7EB] hover:text-white transition-colors"
                  >
                    {service.title[language]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9499A2]">
              {t.footer.contactHeading}
            </h3>
            <div className="space-y-2.5 text-sm text-[#E5E7EB]">
              <p className="font-medium text-white">{SITE_CONFIG.legalName}</p>
              <p className="text-[#C2C6CE]">
                {language === 'lt' ? SITE_CONFIG.address.fullLt : SITE_CONFIG.address.fullRu}
              </p>
              <p className="tabular-nums">
                <a
                  href={SITE_CONFIG.phonePrimaryHref}
                  className="hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0066FF]" aria-hidden="true" />
                  <span>{SITE_CONFIG.phonePrimary}</span>
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="hover:text-white transition-colors text-[#C2C6CE]"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <div className="pt-2 text-xs text-[#9499A2] space-y-1 tabular-nums">
                <p>
                  {language === 'lt'
                    ? SITE_CONFIG.workingHours.weekdaysLt
                    : SITE_CONFIG.workingHours.weekdaysRu}
                </p>
                <p>
                  {language === 'lt'
                    ? SITE_CONFIG.workingHours.weekendLt
                    : SITE_CONFIG.workingHours.weekendRu}
                </p>
              </div>
            </div>
          </div>

          {/* Legal & Extra */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9499A2]">
              {t.footer.legalHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/privatumo-politika"
                  className="text-[#E5E7EB] hover:text-white transition-colors"
                >
                  {t.footer.privacyLink}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openSettings}
                  className="text-[#E5E7EB] hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t.footer.cookiesLink}
                </button>
              </li>
              <li>
                <Link
                  to="/autvadita-parking"
                  className="text-[#E5E7EB] hover:text-white transition-colors"
                >
                  {t.footer.parkingLink}
                </Link>
              </li>
              <li>
                <Link
                  to="/es-projektai"
                  className="text-[#E5E7EB] hover:text-white transition-colors"
                >
                  {t.footer.euProjectsLink}
                </Link>
              </li>
            </ul>
            <div className="pt-2 text-xs text-[#9499A2] space-y-1 tabular-nums">
              <p>
                {t.contact.companyCodeLabel}: {SITE_CONFIG.companyCode}
              </p>
              <p>
                {t.contact.vatCodeLabel}: {SITE_CONFIG.vatCode}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom legal notice */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-xs text-[#9499A2] leading-relaxed">
          <p className="max-w-3xl">{t.footer.disclaimer}</p>
          <p className="shrink-0 tabular-nums">
            © {currentYear} {SITE_CONFIG.legalName}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
