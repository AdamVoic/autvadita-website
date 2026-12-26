import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BatteryCharging, CircleGauge, Disc3, Fan, ScanLine, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES } from '../data/services';

const options = [
  { icon: ScanLine, slug: 'kompiuterine-diagnostika', label: { lt: 'Dega įspėjimo lemputė', ru: 'Горит индикатор ошибки' } },
  { icon: Wrench, slug: 'variklio-remontas', label: { lt: 'Variklio gedimas', ru: 'Проблема с двигателем' } },
  { icon: CircleGauge, slug: 'vaziuokles-remontas', label: { lt: 'Bildesys ar vibracija', ru: 'Стук или вибрация' } },
  { icon: Disc3, slug: 'stabdziu-sistemos-remontas', label: { lt: 'Stabdžių problemos', ru: 'Проблема с тормозами' } },
  { icon: BatteryCharging, slug: 'elektronikos-remontas', label: { lt: 'Elektros gedimas', ru: 'Проблема с электрикой' } },
  { icon: Fan, slug: 'kondicionavimo-sistemos', label: { lt: 'Nėra šildymo ar vėsinimo', ru: 'Нет обогрева или охлаждения' } },
] as const;

export function ServiceFinder() {
  const { language } = useLanguage();
  const [selected, setSelected] = useState<string | null>(null);
  const service = SERVICES.find((item) => item.slug === selected);
  const lt = language === 'lt';

  return (
    <section id="pagalba" className="scroll-mt-24 bg-[#111317] border-b border-white/10 py-16 sm:py-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-16">
          <div className="space-y-4">
            <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#6FA6FF]">{lt ? 'Greita pagalba' : 'Быстрая помощь'}</p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">{lt ? 'Kas nutiko automobiliui?' : 'Что случилось с автомобилем?'}</h2>
            <p className="text-[#B5BAC3] leading-relaxed max-w-md">{lt ? 'Pasirinkite požymį ir peržiūrėkite susijusią paslaugą. Gedimo priežastis paaiškės po diagnostikos.' : 'Выберите симптом, чтобы посмотреть подходящую услугу. Причину неисправности определит диагностика.'}</p>
          </div>
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-2.5" role="group" aria-label={lt ? 'Automobilio požymiai' : 'Симптомы автомобиля'}>
              {options.map(({ icon: Icon, slug, label }) => (
                <button key={slug} type="button" aria-pressed={selected === slug} onClick={() => setSelected(selected === slug ? null : slug)}
                  className={`flex items-center gap-3 text-left px-4 py-4 border rounded-lg text-sm font-medium transition-colors ${selected === slug ? 'border-[#6FA6FF] bg-[#0066FF]/15 text-white' : 'border-white/15 bg-[#1B1E23] text-[#D4D8DF] hover:border-white/40'}`}>
                  <Icon className="w-5 h-5 shrink-0 text-[#6FA6FF]" aria-hidden="true" />
                  {label[language]}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {service && (
                <div className="rounded-lg border border-[#0066FF]/50 bg-[#0066FF]/10 p-5 space-y-3">
                  <p className="text-xs uppercase tracking-wider text-[#8DB8FF]">{lt ? 'Susijusi paslauga' : 'Подходящая услуга'}</p>
                  <h3 className="text-xl font-semibold">{service.title[language]}</h3>
                  <p className="text-sm text-[#C7CBD3]">{service.shortDescription[language]}</p>
                  <div className="flex flex-wrap gap-4 items-center text-sm font-semibold">
                    <Link to={`/paslaugos/${service.slug}`} className="text-[#A7C9FF] hover:text-white">{lt ? 'Plačiau' : 'Подробнее'}</Link>
                    <Link to={`/registracija?service=${encodeURIComponent(service.slug)}`} className="inline-flex items-center gap-2 rounded-md bg-[#0066FF] hover:bg-[#0052CC] text-white px-4 py-2.5">
                      {lt ? 'Registruotis' : 'Записаться'} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
