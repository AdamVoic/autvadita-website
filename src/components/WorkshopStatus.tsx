import { useEffect, useState } from 'react';
import { Clock, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { getVilniusOpenStatus } from '../utils/businessHours';

export function WorkshopStatus() {
  const { language } = useLanguage();
  const [status, setStatus] = useState(() => getVilniusOpenStatus());
  useEffect(() => {
    const timer = window.setInterval(() => setStatus(getVilniusOpenStatus()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  const lt = language === 'lt';

  return (
    <aside className="relative z-10 rounded-xl border border-white/20 bg-[#111317]/85 backdrop-blur-md p-4 shadow-xl text-white w-fit max-w-full" aria-label={lt ? 'Serviso informacija' : 'Информация о сервисе'}>
      <div className="flex items-center gap-2.5 text-sm font-semibold">
        <span className={`h-2.5 w-2.5 rounded-full ${status.isOpen ? 'bg-emerald-400' : 'bg-amber-400'}`} aria-hidden="true" />
        {status.isOpen ? (lt ? 'Pagal grafiką dirbame' : 'По графику открыто') : (lt ? 'Pagal grafiką uždaryta' : 'По графику закрыто')}
      </div>
      <div className="mt-3 space-y-2 text-xs text-[#C7CBD3]">
        <p className="flex items-center gap-2"><Clock className="w-4 h-4" aria-hidden="true" /> {lt ? 'I–V' : 'Пн–Пт'} · 09:00–18:00</p>
        <a href={SITE_CONFIG.googleRating.directionsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
          <MapPin className="w-4 h-4" aria-hidden="true" /> Sietyno g. 8E, Vilnius
        </a>
      </div>
    </aside>
  );
}
