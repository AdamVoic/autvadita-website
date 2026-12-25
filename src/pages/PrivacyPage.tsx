import { useLanguage } from '../context/LanguageContext';
import { FadeReveal } from '../components/MotionPrimitives';
import { usePageSeo } from '../utils/seo';

export function PrivacyPage() {
  const { t } = useLanguage();

  usePageSeo({
    title: `${t.privacy.title} | AUTVADITA`,
    description: t.privacy.subtitle,
    path: '/privatumo-politika',
  });

  return (
    <div className="bg-[#090A0C] text-white pt-32 sm:pt-40 pb-24 sm:pb-32">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        <FadeReveal className="space-y-5 pb-10 border-b border-white/10">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9499A2]">
            {t.privacy.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            {t.privacy.title}
          </h1>
          <p className="text-base text-[#B5BAC3]">{t.privacy.subtitle}</p>
        </FadeReveal>

        <div className="space-y-10">
          {t.privacy.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl font-semibold text-white tracking-tight">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-[15px] text-[#C2C6CE] leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
