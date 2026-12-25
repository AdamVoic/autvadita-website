export const MEDIA_ASSETS = {
  heroWorkshop: '/src/assets/images/hero_bmw_workshop_1798148970997.jpg',
  aboutMechanic: '/src/assets/images/about_mechanic_engine_1798148970640.jpg',
  cinematicHeadlight: '/src/assets/images/cinematic_bmw_headlight_1798148971681.jpg',
  diagnosticsEcu: '/src/assets/images/service_diagnostics_ecu_1798148972735.jpg',
  enginePrecision: '/src/assets/images/service_engine_precision_1798148973200.jpg',
  brakeChassis: '/src/assets/images/service_brake_chassis_1798148972716.jpg',
} as const;

/**
 * Centralized business configuration sourced from autvadita.lt.
 * Rating & review count can be updated here in one place.
 */
export const SITE_CONFIG = {
  brandName: 'AUTVADITA',
  legalName: 'UAB „Autvadita“',
  address: {
    street: 'Sietyno g. 8E',
    city: 'Vilnius',
    postalCode: 'LT-04304',
    countryLt: 'Lietuva',
    countryRu: 'Литва',
    fullLt: 'Sietyno g. 8E, LT-04304 Vilnius, Lietuva',
    fullRu: 'Sietyno g. 8E, LT-04304 Вильнюс, Литва',
  },
  parkingAddress: {
    lt: 'Sietyno g. 6, Vilnius',
    ru: 'Sietyno g. 6, Вильнюс',
  },
  phonePrimary: '+370 686 95 047',
  phonePrimaryHref: 'tel:+37068695047',
  phoneSecondary: '+370 5 245 0027',
  phoneSecondaryHref: 'tel:+37052450027',
  email: 'servisas@autvadita.lt',
  emailHref: 'mailto:servisas@autvadita.lt',
  companyCode: '126272318',
  vatCode: 'LT100003230912',
  timezone: 'Europe/Vilnius',
  workingHours: {
    openHour: 9,
    closeHour: 18,
    weekdaysLt: 'I–V: 09:00–18:00',
    weekdaysRu: 'Пн–Пт: 09:00–18:00',
    weekendLt: 'VI–VII: Nedirbame',
    weekendRu: 'Сб–Вс: Не работаем',
  },
  googleRating: {
    scoreDisplayLt: '4,8',
    scoreDisplayRu: '4,8',
    scoreOutOf: '5',
    reviewCountDisplay: '1 900+',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Autvadita+Vilnius&query_place_id=ChIJ2zJKYLqT3UYR2ybK-nd7_3w',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Sietyno+g.+8E,+Vilnius&destination_place_id=ChIJ2zJKYLqT3UYR2ybK-nd7_3w',
    embedUrl:
      'https://www.google.com/maps?q=Sietyno+g.+8E,+Vilnius,+Lithuania&output=embed',
  },
  timeSlots: [
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '12:00',
    '13:00',
    '13:30',
    '14:00',
    '14:30',
    '15:00',
    '15:30',
    '16:00',
    '16:30',
    '17:00',
  ],
  canonicalBase: 'https://autvadita.lt',
  // Set to true only when connected to a real Cloudflare Pages Function or Supabase backend
  bookingBackendConnected: false,
} as const;
