import { useLanguage } from '../context/LanguageContext';
import { FadeReveal } from '../components/MotionPrimitives';
import { usePageSeo } from '../utils/seo';

export function EuProjectsPage() {
  const { t } = useLanguage();

  usePageSeo({
    title: `${t.euProjects.title} | AUTVADITA`,
    description: t.euProjects.subtitle,
    path: '/es-projektai',
  });

  return (
    <div className="bg-[#090A0C] text-white pt-32 sm:pt-40 pb-24 sm:pb-32">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        <FadeReveal className="max-w-3xl space-y-5">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9499A2]">
            {t.euProjects.eyebrow}
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            {t.euProjects.title}
          </h1>
          <p className="text-base sm:text-lg text-[#B5BAC3] leading-relaxed">
            {t.euProjects.subtitle}
          </p>
        </FadeReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-white/10 pt-12">
          {t.euProjects.projects.map((project, idx) => (
            <article key={project.code} className="bg-[#111317] border border-white/10 p-8 sm:p-10 space-y-5">
              <div className="flex items-center justify-between gap-4 text-xs font-mono text-[#6FA6FF]">
                <span className="tabular-nums">0{idx + 1}</span>
                <span className="text-[#9499A2] text-right">{project.code}</span>
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                {project.title}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#C2C6CE] leading-relaxed">
                {project.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
