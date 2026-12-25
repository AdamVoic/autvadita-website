import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageSeo } from '../utils/seo';

export function NotFoundPage() {
  const { t } = useLanguage();

  usePageSeo({
    title: `${t.notFound.code} — ${t.notFound.title} | AUTVADITA`,
    description: t.notFound.body,
  });

  return (
    <div className="bg-[#090A0C] text-white min-h-[75svh] pt-36 pb-24 flex items-center">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 w-full space-y-6">
        <p className="font-mono text-sm text-[#0066FF] tabular-nums">{t.notFound.code}</p>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
          {t.notFound.title}
        </h1>
        <p className="text-base text-[#B5BAC3] max-w-md">{t.notFound.body}</p>
        <div className="flex flex-wrap gap-3 pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-semibold px-7 py-4 transition-colors"
          >
            <span>{t.notFound.homeBtn}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/paslaugos"
            className="inline-flex items-center gap-2 border border-white/25 hover:border-white text-white text-sm font-medium px-7 py-4 transition-colors"
          >
            <span>{t.notFound.servicesBtn}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
