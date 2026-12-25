import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useCookieConsent } from '../context/CookieConsentContext';
import { useLanguage } from '../context/LanguageContext';

export function CookieSettingsModal() {
  const { isOpen, closeSettings, prefs, savePrefs } = useCookieConsent();
  const { t } = useLanguage();
  const [analytics, setAnalytics] = useState(prefs.analytics);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setAnalytics(prefs.analytics);
      setSaved(false);
    }
  }, [isOpen, prefs.analytics]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeSettings();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeSettings]);

  const handleSave = (nextAnalytics: boolean) => {
    savePrefs(nextAnalytics);
    setAnalytics(nextAnalytics);
    setSaved(true);
    setTimeout(() => {
      closeSettings();
    }, 600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeSettings}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-modal-title"
            className="w-full max-w-lg bg-[#111317] border border-white/15 p-6 sm:p-8 text-white"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <h2 id="cookie-modal-title" className="text-xl font-semibold tracking-tight">
                  {t.cookie.title}
                </h2>
                <p className="text-sm text-[#9499A2] mt-1.5">{t.cookie.description}</p>
              </div>
              <button
                type="button"
                onClick={closeSettings}
                aria-label={t.cookie.closeBtn}
                className="p-2 text-[#9499A2] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="divide-y divide-white/10 my-4">
              <div className="py-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-white">{t.cookie.necessaryTitle}</p>
                  <p className="text-xs text-[#9499A2] mt-1 leading-relaxed">
                    {t.cookie.necessaryDesc}
                  </p>
                </div>
                <span className="text-xs text-[#9499A2] whitespace-nowrap shrink-0 pt-0.5">
                  {t.cookie.necessaryStatus}
                </span>
              </div>

              <label className="py-4 flex items-start justify-between gap-4 cursor-pointer">
                <div>
                  <p className="text-sm font-medium text-white">{t.cookie.analyticsTitle}</p>
                  <p className="text-xs text-[#9499A2] mt-1 leading-relaxed">
                    {t.cookie.analyticsDesc}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#0066FF] cursor-pointer shrink-0"
                />
              </label>
            </div>

            {saved && (
              <p className="text-xs text-[#6FA6FF] mb-4">{t.cookie.savedNotice}</p>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => handleSave(analytics)}
                className="flex-1 py-3 px-5 border border-white/25 text-sm font-medium text-white hover:border-white transition-colors cursor-pointer"
              >
                {t.cookie.saveBtn}
              </button>
              <button
                type="button"
                onClick={() => handleSave(true)}
                className="flex-1 py-3 px-5 bg-[#0066FF] hover:bg-[#0052CC] text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                {t.cookie.acceptAllBtn}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
