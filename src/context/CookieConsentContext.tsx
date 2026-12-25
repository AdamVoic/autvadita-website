import { createContext, ReactNode, useContext, useState } from 'react';

interface CookiePrefs {
  necessary: true;
  analytics: boolean;
}

interface CookieConsentContextValue {
  isOpen: boolean;
  openSettings: () => void;
  closeSettings: () => void;
  prefs: CookiePrefs;
  savePrefs: (analytics: boolean) => void;
}

const STORAGE_KEY = 'autvadita_cookie_prefs';

const CookieConsentContext = createContext<CookieConsentContextValue | undefined>(undefined);

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefs, setPrefs] = useState<CookiePrefs>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CookiePrefs>;
        return { necessary: true, analytics: Boolean(parsed.analytics) };
      }
    } catch {
      // Ignore storage errors
    }
    return { necessary: true, analytics: false };
  });

  const savePrefs = (analytics: boolean) => {
    const next: CookiePrefs = { necessary: true, analytics };
    setPrefs(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <CookieConsentContext.Provider
      value={{
        isOpen,
        openSettings: () => setIsOpen(true),
        closeSettings: () => setIsOpen(false),
        prefs,
        savePrefs,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) throw new Error('useCookieConsent must be used within CookieConsentProvider');
  return ctx;
}
