import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { CookieConsentProvider } from './context/CookieConsentContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { CookieSettingsModal } from './components/CookieSettingsModal';
import { HomePage } from './pages/HomePage';
const ServicesPage = lazy(() => import('./pages/ServicesPage').then(m => ({ default: m.ServicesPage })));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage').then(m => ({ default: m.ServiceDetailPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const GalleryPage = lazy(() => import('./pages/GalleryPage').then(m => ({ default: m.GalleryPage })));
const FaqPage = lazy(() => import('./pages/FaqPage').then(m => ({ default: m.FaqPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const BookingPage = lazy(() => import('./pages/BookingPage').then(m => ({ default: m.BookingPage })));
const ParkingPage = lazy(() => import('./pages/ParkingPage').then(m => ({ default: m.ParkingPage })));
const EuProjectsPage = lazy(() => import('./pages/EuProjectsPage').then(m => ({ default: m.EuProjectsPage })));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage').then(m => ({ default: m.PrivacyPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      >
        <Suspense fallback={<div className="min-h-[50svh]" aria-busy="true" />}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/paslaugos" element={<ServicesPage />} />
          <Route path="/paslaugos/:slug" element={<ServiceDetailPage />} />
          <Route path="/apie-mus" element={<AboutPage />} />
          <Route path="/galerija" element={<GalleryPage />} />
          <Route path="/duk" element={<FaqPage />} />
          <Route path="/kontaktai" element={<ContactPage />} />
          <Route path="/registracija" element={<BookingPage />} />
          <Route path="/autvadita-parking" element={<ParkingPage />} />
          <Route path="/es-projektai" element={<EuProjectsPage />} />
          <Route path="/privatumo-politika" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <CookieConsentProvider>
          <BrowserRouter>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col bg-[#090A0C] text-white">
              <Header />
              <main className="flex-1">
                <AnimatedRoutes />
              </main>
              <Footer />
              <MobileActionBar />
              <CookieSettingsModal />
            </div>
          </BrowserRouter>
        </CookieConsentProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
