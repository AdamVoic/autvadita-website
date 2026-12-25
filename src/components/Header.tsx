import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { BrandWordmark } from './BrandWordmark';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/paslaugos', label: t.nav.services },
    { to: '/apie-mus', label: t.nav.about },
    { to: '/galerija', label: t.nav.gallery },
    { to: '/duk', label: t.nav.faq },
    { to: '/kontaktai', label: t.nav.contact },
  ];

  const isSolid = scrolled || !isHome || menuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isSolid
            ? 'bg-[#090A0C]/92 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-[#090A0C]/80 via-[#090A0C]/35 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
          {/* Brand wordmark */}
          <Link
            to="/"
            aria-label="AUTVADITA"
            className="text-white hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
          >
            <BrandWordmark size="nav" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label={language === 'lt' ? 'Pagrindinė navigacija' : 'Основная навигация'}
            className="hidden xl:flex items-center gap-7"
          >
            {navItems.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 text-[13px] font-medium tracking-[0.02em] transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-white' : 'text-[#C2C6CE] hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0066FF]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden xl:flex items-center gap-6 shrink-0">
            {/* Language switcher */}
            <div
              role="group"
              aria-label={language === 'lt' ? 'Kalbos pasirinkimas' : 'Выбор языка'}
              className="flex items-center gap-1.5 text-[12px] font-medium tracking-[0.08em] shrink-0"
            >
              <button
                type="button"
                onClick={() => setLanguage('lt')}
                className={`px-1 py-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  language === 'lt' ? 'text-white' : 'text-[#9499A2] hover:text-white'
                }`}
              >
                LT
              </button>
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => setLanguage('ru')}
                className={`px-1 py-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  language === 'ru' ? 'text-white' : 'text-[#9499A2] hover:text-white'
                }`}
              >
                RU
              </button>
            </div>

            <a
              href={SITE_CONFIG.phonePrimaryHref}
              className="text-[13px] font-medium text-[#E5E7EB] hover:text-white transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              {SITE_CONFIG.phonePrimary}
            </a>

            <Link
              to="/registracija"
              className="inline-flex items-center gap-2 bg-[#0066FF] hover:bg-[#0052CC] text-white text-[13px] font-semibold px-5 py-2.5 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.nav.book}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile / tablet right controls */}
          <div className="flex xl:hidden items-center gap-3 shrink-0">
            <div className="flex items-center gap-1 text-[12px] font-semibold tracking-[0.06em]">
              <button
                type="button"
                onClick={() => setLanguage('lt')}
                className={`px-1.5 py-2 cursor-pointer ${
                  language === 'lt' ? 'text-white' : 'text-[#9499A2]'
                }`}
              >
                LT
              </button>
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => setLanguage('ru')}
                className={`px-1.5 py-2 cursor-pointer ${
                  language === 'ru' ? 'text-white' : 'text-[#9499A2]'
                }`}
              >
                RU
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="w-11 h-11 inline-flex items-center justify-center text-white border border-white/15 hover:border-white/35 transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile / tablet navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#090A0C] pt-24 pb-24 px-6 flex flex-col justify-between overflow-y-auto xl:hidden"
          >
            <nav className="flex flex-col divide-y divide-white/10 mt-4">
              {navItems.map((item, idx) => {
                const active =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className={`py-4 flex items-center justify-between text-2xl sm:text-3xl font-semibold tracking-tight transition-colors ${
                        active ? 'text-[#0066FF]' : 'text-white hover:text-[#0066FF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#9499A2] tabular-nums">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-10 pt-6 border-t border-white/10 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <a
                  href={SITE_CONFIG.phonePrimaryHref}
                  className="inline-flex items-center gap-2.5 text-lg font-medium text-white tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#0066FF]" aria-hidden="true" />
                  <span>{SITE_CONFIG.phonePrimary}</span>
                </a>
                <span className="text-sm text-[#9499A2]">
                  {language === 'lt'
                    ? SITE_CONFIG.address.fullLt
                    : SITE_CONFIG.address.fullRu}
                </span>
              </div>

              <Link
                to="/registracija"
                onClick={() => setMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold py-4 px-6 transition-colors"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
