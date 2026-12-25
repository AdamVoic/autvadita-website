import { Link } from 'react-router-dom';
import { Calendar, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Sticky bottom mobile action bar respecting the 15% mobile sticky height cap (~56px height).
 */
export function MobileActionBar() {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 xl:hidden bg-[#090A0C]/95 backdrop-blur-md border-t border-white/15">
      <div className="grid grid-cols-2 divide-x divide-white/10">
        <a
          href={SITE_CONFIG.phonePrimaryHref}
          className="h-14 inline-flex items-center justify-center gap-2 text-sm font-medium text-white active:bg-white/10 transition-colors"
        >
          <Phone className="w-4 h-4 text-[#0066FF]" aria-hidden="true" />
          <span>{t.nav.call}</span>
        </a>
        <Link
          to="/registracija"
          className="h-14 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#0066FF] active:bg-[#0052CC] transition-colors"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>{t.nav.book}</span>
        </Link>
      </div>
    </div>
  );
}
