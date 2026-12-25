import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GENERAL_FAQS } from '../data/services';
import { FaqItem } from '../types';
import { Accordion } from '../components/Accordion';
import { FadeReveal } from '../components/MotionPrimitives';
import { usePageSeo } from '../utils/seo';

type Filter = 'all' | FaqItem['category'];

export function FaqPage() {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<Filter>('all');

  usePageSeo({
    title:
      language === 'lt'
        ? 'Dažniausiai užduodami klausimai | AUTVADITA'
        : 'Частые вопросы | AUTVADITA',
    description: t.faq.subtitle,
    path: '/duk',
  });

  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: t.faq.filterAll },
    { id: 'general', label: t.faq.filterGeneral },
    { id: 'services', label: t.faq.filterServices },
    { id: 'booking', label: t.faq.filterBooking },
    { id: 'location', label: t.faq.filterLocation },
  ];

  const items =
    filter === 'all' ? GENERAL_FAQS : GENERAL_FAQS.filter((f) => f.category === filter);

  return (
    <div className="bg-[#F5F5F7] text-[#090A0C] pt-32 sm:pt-40 pb-24 sm:pb-32">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <FadeReveal className="max-w-3xl space-y-5 mb-12">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#555B66]">
            {t.faq.eyebrow}
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            {t.faq.title}
          </h1>
          <p className="text-base sm:text-lg text-[#4A505C]">{t.faq.subtitle}</p>
        </FadeReveal>

        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-4 py-2.5 text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                filter === item.id
                  ? 'bg-[#090A0C] border-[#090A0C] text-white'
                  : 'border-[#090A0C]/15 text-[#3D424D] hover:border-[#090A0C]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="max-w-4xl">
          <Accordion
            tone="light"
            items={items.map((f) => ({
              id: f.id,
              question: f.question[language],
              answer: f.answer[language],
            }))}
          />
        </div>

        <div className="mt-16 pt-12 border-t border-[#090A0C]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 max-w-4xl">
          <p className="text-base font-medium text-[#090A0C]">{t.contact.subtitle}</p>
          <Link
            to="/kontaktai"
            className="inline-flex items-center justify-center gap-2.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-semibold px-7 py-4 transition-colors"
          >
            <span>{t.nav.contact}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
