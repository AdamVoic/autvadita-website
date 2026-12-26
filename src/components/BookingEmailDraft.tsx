import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { SERVICES } from '../data/services';
import { BookingFormData } from '../types';

export function BookingEmailDraft({ data, onEdit }: { data: BookingFormData; onEdit: () => void }) {
  const { language } = useLanguage();
  const lt = language === 'lt';
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, []);
  const service = SERVICES.find((item) => item.slug === data.serviceSlug)?.title[language] ?? data.serviceSlug;
  const subject = lt ? 'Registracijos užklausa į AUTVADITA' : 'Запрос на запись в AUTVADITA';
  const body = [
    lt ? 'Laba diena, norėčiau užsiregistruoti į servisą.' : 'Здравствуйте! Хочу записаться в сервис.',
    '',
    `${lt ? 'Vardas' : 'Имя'}: ${data.fullName}`,
    `${lt ? 'Telefonas' : 'Телефон'}: ${data.phone}`,
    `${lt ? 'El. paštas' : 'Электронная почта'}: ${data.email}`,
    `${lt ? 'Automobilis' : 'Автомобиль'}: ${data.brand} ${data.model} (${data.year})`,
    ...(data.licensePlate ? [`${lt ? 'Valstybinis numeris' : 'Номер автомобиля'}: ${data.licensePlate}`] : []),
    `${lt ? 'Paslauga' : 'Услуга'}: ${service}`,
    `${lt ? 'Pageidaujamas laikas' : 'Желаемое время'}: ${data.date} ${data.time}`,
    `${lt ? 'Gedimo aprašymas' : 'Описание проблемы'}: ${data.description}`,
  ].join('\n');
  const mailto = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  }

  return (
    <div className="rounded-xl bg-[#111317] border border-white/15 p-6 sm:p-10 text-white space-y-5">
      <div className="inline-flex items-center gap-2 text-[#8DB8FF] text-xs font-semibold uppercase tracking-wider">
        <Mail className="w-4 h-4" aria-hidden="true" /> {lt ? 'Registracijos užklausa' : 'Запрос на запись'}
      </div>
      <h3 ref={headingRef} tabIndex={-1} className="text-2xl sm:text-3xl font-semibold">{lt ? 'Laiškas paruoštas' : 'Письмо подготовлено'}</h3>
      <p className="text-sm sm:text-base text-[#C2C6CE] max-w-xl leading-relaxed">
        {lt ? 'Užklausa dar neišsiųsta. Atidarykite el. pašto programą ir išsiųskite laišką servisui. Vizito laiką patvirtins serviso komanda.' : 'Запрос ещё не отправлен. Откройте почтовое приложение и отправьте письмо в сервис. Время визита подтвердит команда сервиса.'}
      </p>
      <div className="rounded-lg border border-white/10 bg-[#090A0C] p-4 text-sm text-[#D4D8DF]">
        <p className="text-[#9499A2] mb-1">{lt ? 'Gavėjas' : 'Получатель'}</p>
        <p className="font-medium">{SITE_CONFIG.email}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <a href={mailto} className="inline-flex items-center gap-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] px-5 py-3.5 text-sm font-semibold">
          <Mail className="w-4 h-4" aria-hidden="true" /> {lt ? 'Atidaryti el. paštą' : 'Открыть почту'}
        </a>
        <button type="button" onClick={copyDraft} className="inline-flex items-center gap-2 rounded-lg border border-white/20 hover:border-white/50 px-5 py-3.5 text-sm font-medium">
          {copyState === 'copied' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copyState === 'copied' ? (lt ? 'Nukopijuota' : 'Скопировано') : (lt ? 'Kopijuoti laišką' : 'Скопировать письмо')}
        </button>
        <a href={SITE_CONFIG.phonePrimaryHref} className="inline-flex items-center gap-2 rounded-lg border border-white/20 hover:border-white/50 px-5 py-3.5 text-sm font-medium">
          <Phone className="w-4 h-4" aria-hidden="true" /> {lt ? 'Skambinti' : 'Позвонить'}
        </a>
      </div>
      <p role="status" className="text-xs text-[#C2C6CE]">{copyState === 'failed' ? (lt ? 'Nukopijuokite tekstą iš žemiau esančios peržiūros.' : 'Скопируйте текст из предпросмотра ниже.') : ''}</p>
      <details className="text-sm text-[#C2C6CE]">
        <summary className="cursor-pointer text-[#8DB8FF]">{lt ? 'Peržiūrėti laišką' : 'Просмотреть письмо'}</summary>
        <textarea readOnly value={`${subject}\n\n${body}`} aria-label={lt ? 'Laiško tekstas' : 'Текст письма'} className="mt-3 w-full min-h-64 rounded-lg border border-white/15 bg-[#090A0C] p-3 text-white" />
      </details>
      <button type="button" onClick={onEdit} className="text-sm text-[#8DB8FF] hover:text-white underline underline-offset-4">{lt ? 'Keisti duomenis' : 'Изменить данные'}</button>
    </div>
  );
}
