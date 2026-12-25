import { ContactSectionContent } from '../components/ContactMapEmbed';
import { useLanguage } from '../context/LanguageContext';
import { usePageSeo } from '../utils/seo';

export function ContactPage() {
  const { language, t } = useLanguage();

  usePageSeo({
    title:
      language === 'lt'
        ? 'Kontaktai | UAB „Autvadita“ — Sietyno g. 8E, Vilnius'
        : 'Контакты | UAB „Autvadita“ — Sietyno g. 8E, Вильнюс',
    description: t.contact.subtitle,
    path: '/kontaktai',
  });

  return (
    <div className="bg-[#090A0C] text-white pt-32 sm:pt-40 pb-24 sm:pb-32">
      <ContactSectionContent headingAs="h1" />
    </div>
  );
}
