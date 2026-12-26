export type Language = 'lt' | 'ru';

export type LocalizedString = Record<Language, string>;

export type ServiceCategory = 'all' | 'diagnostics' | 'mechanical' | 'electronics' | 'maintenance';

export type SchematicVariant =
  | 'diagnostics'
  | 'engine'
  | 'chassis'
  | 'xdrive'
  | 'brakes'
  | 'electronics'
  | 'coding'
  | 'climate'
  | 'walnut'
  | 'maintenance';

export interface ServiceFaq {
  question: LocalizedString;
  answer: LocalizedString;
}

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  category: Exclude<ServiceCategory, 'all'>;
  title: LocalizedString;
  shortDescription: LocalizedString;
  fullDescription: Record<Language, string[]>;
  symptoms: LocalizedString[];
  process: {
    title: LocalizedString;
    description: LocalizedString;
  }[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
  image?: string;
  imageAlt: LocalizedString;
  imagePosition?: string;
  schematic: SchematicVariant;
  featuredSpan?: 'wide' | 'tall' | 'standard';
}

export interface GalleryItem {
  id: string;
  image: string;
  category: 'vehicles' | 'diagnostics' | 'engine' | 'details';
  title: LocalizedString;
  caption: LocalizedString;
  isIllustrative: boolean;
  aspect: 'wide' | 'square' | 'tall' | 'standard';
}

export interface FaqItem {
  id: string;
  category: 'general' | 'services' | 'booking' | 'location';
  question: LocalizedString;
  answer: LocalizedString;
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  email: string;
  brand: 'BMW' | 'MINI';
  model: string;
  year: string;
  licensePlate: string;
  serviceSlug: string;
  date: string;
  time: string;
  description: string;
  privacyAccepted: boolean;
}

export interface BookingSubmissionResult {
  mode: 'draft' | 'live';
  referenceId: string;
  submittedAt: string;
  data: BookingFormData;
}
