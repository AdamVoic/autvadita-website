import { Language } from '../types';

export interface Translations {
  meta: {
    homeTitle: string;
    homeDescription: string;
  };
  nav: {
    home: string;
    services: string;
    about: string;
    gallery: string;
    faq: string;
    contact: string;
    book: string;
    openMenu: string;
    closeMenu: string;
    call: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    ratingLabel: string;
    scrollLabel: string;
    heroImgAlt: string;
  };
  trust: {
    items: { num: string; title: string; subtitle: string }[];
  };
  services: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    allServicesBtn: string;
    moreDetails: string;
    filterAll: string;
    filterDiagnostics: string;
    filterMechanical: string;
    filterElectronics: string;
    filterMaintenance: string;
    detailSymptomsTitle: string;
    detailProcessTitle: string;
    detailFaqTitle: string;
    detailRelatedTitle: string;
    detailBookCta: string;
    detailBookNote: string;
    detailBack: string;
    noPricesNote: string;
  };
  about: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    p1: string;
    p2: string;
    benefits: string[];
    cta: string;
    imgAlt: string;
    pageTitle: string;
    pageSubtitle: string;
    dpfTitle: string;
    dpfBody: string;
    independentTitle: string;
    independentBody: string;
  };
  cinematic: {
    line1: string;
    line2: string;
    line3: string;
    imgAlt: string;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { num: string; title: string; desc: string }[];
  };
  reviews: {
    eyebrow: string;
    title: string;
    summarySub: string;
    readAllBtn: string;
    verifiedNoteTitle: string;
    verifiedNoteBody: string;
    cards: { title: string; body: string; cta: string }[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    illustrativeNotice: string;
    illustrativeTag: string;
    viewAllBtn: string;
    filterAll: string;
    filterVehicles: string;
    filterDiagnostics: string;
    filterEngine: string;
    filterDetails: string;
    closeLightbox: string;
    prevImage: string;
    nextImage: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    demoBannerTitle: string;
    demoBannerBody: string;
    requestNotice: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      brand: string;
      model: string;
      modelPlaceholder: string;
      year: string;
      yearPlaceholder: string;
      licensePlate: string;
      licensePlateOptional: string;
      licensePlatePlaceholder: string;
      service: string;
      servicePlaceholder: string;
      date: string;
      datePlaceholder: string;
      time: string;
      timePlaceholder: string;
      description: string;
      descriptionPlaceholder: string;
      privacy: string;
      privacyLink: string;
    };
    calendar: {
      months: string[];
      weekdays: string[];
      workingHoursHint: string;
      prevMonth: string;
      nextMonth: string;
      closedDayHint: string;
    };
    validation: {
      fullNameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
      emailRequired: string;
      emailInvalid: string;
      modelRequired: string;
      yearInvalid: string;
      serviceRequired: string;
      dateRequired: string;
      dateInvalid: string;
      timeRequired: string;
      descriptionRequired: string;
      privacyRequired: string;
    };
    submit: string;
    submitting: string;
    demoResultTitle: string;
    demoResultBody: string;
    demoReferenceLabel: string;
    demoReset: string;
    callInstead: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allFaqBtn: string;
    filterAll: string;
    filterGeneral: string;
    filterServices: string;
    filterBooking: string;
    filterLocation: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    openNow: string;
    closedNow: string;
    vilniusTimeLabel: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    detailsLabel: string;
    companyCodeLabel: string;
    vatCodeLabel: string;
    callBtn: string;
    emailBtn: string;
    directionsBtn: string;
    bookBtn: string;
  };
  parking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    body1: string;
    body2: string;
    features: { title: string; desc: string }[];
    contactNote: string;
  };
  euProjects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    projects: { code: string; title: string; desc: string }[];
  };
  privacy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  cookie: {
    title: string;
    description: string;
    necessaryTitle: string;
    necessaryDesc: string;
    necessaryStatus: string;
    analyticsTitle: string;
    analyticsDesc: string;
    saveBtn: string;
    acceptAllBtn: string;
    closeBtn: string;
    savedNotice: string;
  };
  footer: {
    description: string;
    navHeading: string;
    servicesHeading: string;
    contactHeading: string;
    legalHeading: string;
    privacyLink: string;
    cookiesLink: string;
    parkingLink: string;
    euProjectsLink: string;
    backToTop: string;
    disclaimer: string;
    rights: string;
  };
  notFound: {
    code: string;
    title: string;
    body: string;
    homeBtn: string;
    servicesBtn: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  lt: {
    meta: {
      homeTitle: 'BMW ir MINI servisas Vilniuje | AUTVADITA',
      homeDescription:
        'Specializuotas BMW ir MINI servisas Vilniuje. Kompiuterinė diagnostika, variklių, važiuoklės ir elektronikos remontas. Registruokitės vizitui.',
    },
    nav: {
      home: 'Pradžia',
      services: 'Paslaugos',
      about: 'Apie mus',
      gallery: 'Galerija',
      faq: 'DUK',
      contact: 'Kontaktai',
      book: 'Registruotis',
      openMenu: 'Atidaryti meniu',
      closeMenu: 'Uždaryti meniu',
      call: 'Skambinti',
    },
    hero: {
      eyebrow: 'Specializuotas automobilių servisas · Vilnius',
      titleLine1: 'BMW ir MINI',
      titleLine2: 'servisas Vilniuje.',
      subtitle:
        'Profesionali diagnostika, techninė priežiūra ir remontas. Jūsų automobiliui – specializuota priežiūra ir dėmesys kiekvienai detalei.',
      primaryCta: 'Registruotis vizitui',
      secondaryCta: 'Mūsų paslaugos',
      ratingLabel: 'Google atsiliepimų',
      scrollLabel: 'Slinkti žemyn',
      heroImgAlt:
        'Tamsiai grafito spalvos BMW M4 kupė moderniame autoservise (iliustracinė nuotrauka)',
    },
    trust: {
      items: [
        {
          num: '01',
          title: 'BMW ir MINI specializacija',
          subtitle: 'Nepriklausomas servisas, sutelktas tik į šias markes',
        },
        {
          num: '02',
          title: 'Profesionalios diagnostikos įranga',
          subtitle: 'Tiksli elektroninių ir mechaninių sistemų analizė',
        },
        {
          num: '03',
          title: 'Atliktų darbų garantija',
          subtitle: 'Atsakingas požiūris ir kokybės kontrolė',
        },
        {
          num: '04',
          title: '1 900+ Google atsiliepimų',
          subtitle: '4,8 / 5 įvertinimas Google platformoje',
        },
      ],
    },
    services: {
      eyebrow: '01 · Paslaugos',
      titleLine1: 'Specializuota priežiūra',
      titleLine2: 'jūsų automobiliui.',
      subtitle:
        'Nuo kasdienės techninės priežiūros iki sudėtingų variklio ir elektronikos remonto darbų.',
      allServicesBtn: 'Visos paslaugos',
      moreDetails: 'Plačiau',
      filterAll: 'Visos',
      filterDiagnostics: 'Diagnostika ir valymas',
      filterMechanical: 'Mechanika ir važiuoklė',
      filterElectronics: 'Elektronika ir kodavimas',
      filterMaintenance: 'Priežiūra ir klimatas',
      detailSymptomsTitle: 'Dažniausi simptomai',
      detailProcessTitle: 'Kaip atliekama paslauga',
      detailFaqTitle: 'Susiję klausimai',
      detailRelatedTitle: 'Susijusios paslaugos',
      detailBookCta: 'Registruotis šiai paslaugai',
      detailBookNote:
        'Tai yra registracijos užklausa. Tikslų vizito laiką, darbų apimtį ir kainą patvirtiname susisiekę telefonu.',
      detailBack: 'Grįžti į visas paslaugas',
      noPricesNote:
        'Darbų kaina ir trukmė priklauso nuo konkretaus modelio bei diagnostikos rezultatų ir aptariama prieš pradedant darbus.',
    },
    about: {
      eyebrow: '02 · Apie mus',
      titleLine1: 'Patirtis, kuria galite',
      titleLine2: 'pasitikėti.',
      p1: '„Autvadita“ – specializuotas BMW ir MINI automobilių servisas Vilniuje. Mūsų komanda nuolat gilina žinias ir taiko šiuolaikinius diagnostikos bei remonto sprendimus.',
      p2: 'Kiekvienam automobiliui skiriame individualų dėmesį, siekdami tiksliai nustatyti gedimo priežastį ir pasiūlyti tinkamiausią remonto sprendimą.',
      benefits: [
        'Specializuotos BMW ir MINI žinios',
        'Šiuolaikiška diagnostikos įranga',
        'Individualus požiūris į kiekvieną automobilį',
        'Atliktų darbų garantija',
      ],
      cta: 'Daugiau apie mus',
      imgAlt:
        'Serviso specialistas dirba prie BMW variklio skyriaus (iliustracinė nuotrauka)',
      pageTitle: 'Specializuotas BMW ir MINI servisas Vilniuje.',
      pageSubtitle:
        'UAB „Autvadita“ įsikūrusi Sietyno g. 8E, patogioje vietoje šalia Vilniaus vakarinio aplinkkelio.',
      dpfTitle: 'Specializuotas DPF/FAP filtrų valymas',
      dpfBody:
        'Be kasdienės ir sudėtingos BMW bei MINI automobilių priežiūros, bendrovė taip pat yra įkūrusi „DPFservisas“ kryptį, skirtą dyzelinių automobilių DPF/FAP filtrų ir katalizatorių valymui bei atnaujinimui specializuota įranga.',
      independentTitle: 'Nepriklausomo specialisto principas',
      independentBody:
        'Esame nepriklausomas BMW ir MINI automobilių servisas. Dirbame vadovaudamiesi technine dokumentacija, aiškiu darbų suderinimu ir atsakomybe už kiekvieną sprendimą, todėl nesame oficialus BMW AG ar MINI gamintojo atstovas.',
    },
    cinematic: {
      line1: 'Tikslumas.',
      line2: 'Patirtis.',
      line3: 'Atsakomybė.',
      imgAlt:
        'Tamsaus BMW LED priekinio žibinto ir grotelių stambus planas (iliustracinė nuotrauka)',
    },
    process: {
      eyebrow: '03 · Procesas',
      title: 'Kaip vyksta automobilio remontas?',
      subtitle: 'Aiški eiga nuo pirmojo skambučio iki paruošto automobilio atsiėmimo.',
      steps: [
        {
          num: '01',
          title: 'Registracija',
          desc: 'Susisiekite telefonu arba užpildykite registracijos formą internetu.',
        },
        {
          num: '02',
          title: 'Diagnostika',
          desc: 'Įvertiname automobilio techninę būklę ir nustatome gedimo priežastį.',
        },
        {
          num: '03',
          title: 'Darbų suderinimas',
          desc: 'Aptariame reikalingus darbus, jų kainą ir atlikimo terminus.',
        },
        {
          num: '04',
          title: 'Automobilio atsiėmimas',
          desc: 'Atlikus sutartus darbus informuojame, kada galite atsiimti automobilį.',
        },
      ],
    },
    reviews: {
      eyebrow: '04 · Atsiliepimai',
      title: 'Klientų pasitikėjimas.',
      summarySub: 'atsiliepimų Google platformoje',
      readAllBtn: 'Skaityti visus atsiliepimus',
      verifiedNoteTitle: 'Tik tikri ir patikrinami atsiliepimai',
      verifiedNoteBody:
        'Šioje svetainėje nepublikuojame išgalvotų komentarų ar vardų. Visus klientų įvertinimus galite peržiūrėti tiesiogiai oficialiame UAB „Autvadita“ Google Maps profilyje.',
      cards: [
        {
          title: 'Patikrinamas Google įvertinimas',
          body: '4,8 iš 5 balų įvertinimas ir daugiau nei 1 900 realių vairuotojų atsiliepimų vienoje vietoje Google platformoje.',
          cta: 'Atverti Google profilį',
        },
        {
          title: 'Skaidrus darbų suderinimas',
          body: 'Daugelis klientų grįžta dėl aiškios komunikacijos – reikiami darbai ir jų kaina visuomet aptariami prieš pradedant remontą.',
          cta: 'Skaityti klientų patirtis',
        },
        {
          title: 'Palikite savo atsiliepimą',
          body: 'Jau lankėtės „Autvadita“ servise? Jūsų realus įvertinimas Google Maps padeda kitiems BMW ir MINI vairuotojams.',
          cta: 'Įvertinti Google Maps',
        },
      ],
    },
    gallery: {
      eyebrow: '05 · Galerija',
      title: 'Mūsų darbų galerija.',
      subtitle: 'Workshop estetika, diagnostikos procesai ir inžinerinis tikslumas.',
      illustrativeNotice:
        'Pastaba: šioje demonstracinėje versijoje pateikiamos aukštos raiškos iliustracinės nuotraukos, atspindinčios BMW ir MINI serviso atmosferą. Jos nėra pateikiamos kaip konkretūs atlikti klientų projektai.',
      illustrativeTag: 'Iliustracinė nuotrauka',
      viewAllBtn: 'Visa galerija',
      filterAll: 'Visos',
      filterVehicles: 'Automobiliai',
      filterDiagnostics: 'Diagnostika',
      filterEngine: 'Variklis',
      filterDetails: 'Detalės',
      closeLightbox: 'Uždaryti peržiūrą',
      prevImage: 'Ankstesnė nuotrauka',
      nextImage: 'Kita nuotrauka',
    },
    booking: {
      eyebrow: '06 · Registracija',
      title: 'Registracija į servisą',
      subtitle:
        'Užpildykite formą ir susisieksime su Jumis dėl tinkamiausio vizito laiko.',
      demoBannerTitle: 'Demonstracinis režimas',
      demoBannerBody:
        'Ši forma veikia privačioje demonstracinėje aplinkoje. Duomenys nėra siunčiami į „Autvadita“ servisą ir niekur neišsaugomi. Norėdami užsiregistruoti iš tikrųjų, skambinkite +370 686 95 047.',
      requestNotice:
        'Tai yra registracijos užklausa – galutinį vizito laiką visuomet patvirtina serviso komanda.',
      fields: {
        fullName: 'Vardas ir pavardė',
        fullNamePlaceholder: 'Pvz., Vardenis Pavardenis',
        phone: 'Telefono numeris',
        phonePlaceholder: '+370 6XX XXXXX',
        email: 'El. paštas',
        emailPlaceholder: 'vardas@pastas.lt',
        brand: 'Automobilio markė',
        model: 'Automobilio modelis',
        modelPlaceholder: 'Pvz., 530d xDrive (G30) arba Cooper S',
        year: 'Pagaminimo metai',
        yearPlaceholder: 'Pvz., 2019',
        licensePlate: 'Valstybinis numeris',
        licensePlateOptional: '(neprivaloma)',
        licensePlatePlaceholder: 'Pvz., ABC 123',
        service: 'Pageidaujama paslauga',
        servicePlaceholder: 'Pasirinkite paslaugą',
        date: 'Pageidaujama vizito data',
        datePlaceholder: 'Pasirinkite darbo dieną',
        time: 'Pageidaujamas laikas',
        timePlaceholder: 'Pasirinkite laiką',
        description: 'Gedimo aprašymas',
        descriptionPlaceholder:
          'Trumpai aprašykite pastebėtus simptomus, prietaisų skydelio pranešimus ar pageidaujamą priežiūrą.',
        privacy: 'Patvirtinu, kad susipažinau su',
        privacyLink: 'privatumo politika',
      },
      calendar: {
        months: [
          'Sausis',
          'Vasaris',
          'Kovas',
          'Balandis',
          'Gegužė',
          'Birželis',
          'Liepa',
          'Rugpjūtis',
          'Rugsėjis',
          'Spalis',
          'Lapkritis',
          'Gruodis',
        ],
        weekdays: ['Pr', 'An', 'Tr', 'Kt', 'Pn', 'Št', 'Sk'],
        workingHoursHint: 'Darbo laikas: I–V, 09:00–18:00. Savaitgaliai ir praėjusios datos negalimos.',
        prevMonth: 'Ankstesnis mėnuo',
        nextMonth: 'Kitas mėnuo',
        closedDayHint: 'Savaitgaliais nedirbame',
      },
      validation: {
        fullNameRequired: 'Įveskite vardą ir pavardę.',
        phoneRequired: 'Įveskite telefono numerį.',
        phoneInvalid: 'Patikrinkite telefono numerio formatą.',
        emailRequired: 'Įveskite el. pašto adresą.',
        emailInvalid: 'Įveskite teisingą el. pašto adresą.',
        modelRequired: 'Įveskite automobilio modelį.',
        yearInvalid: 'Įveskite teisingus pagaminimo metus (1990–2026).',
        serviceRequired: 'Pasirinkite pageidaujamą paslaugą.',
        dateRequired: 'Pasirinkite vizito datą.',
        dateInvalid: 'Galima pasirinkti tik būsimas darbo dienas (I–V).',
        timeRequired: 'Pasirinkite pageidaujamą laiką.',
        descriptionRequired: 'Trumpai aprašykite gedimą arba priežiūros poreikį.',
        privacyRequired: 'Privalote patvirtinti, kad susipažinote su privatumo politika.',
      },
      submit: 'Pateikti registraciją',
      submitting: 'Tikrinami duomenys...',
      demoResultTitle: 'Demonstracinė užklausa parengta (neišsiųsta)',
      demoResultBody:
        'Formos validacija sėkmingai įvykdyta, tačiau kadangi serverio integracija dar neprijungta, ši informacija NEBUVO išsiųsta UAB „Autvadita“. Tikrai registracijai prašome skambinti arba rašyti el. paštu.',
      demoReferenceLabel: 'Demo užklausos kodas',
      demoReset: 'Pildyti iš naujo',
      callInstead: 'Skambinti +370 686 95 047',
    },
    faq: {
      eyebrow: '07 · DUK',
      title: 'Dažniausiai užduodami klausimai',
      subtitle: 'Aiškūs atsakymai apie mūsų specializaciją, registraciją ir darbo tvarką.',
      allFaqBtn: 'Visi klausimai',
      filterAll: 'Visi',
      filterGeneral: 'Bendrieji',
      filterServices: 'Paslaugos',
      filterBooking: 'Registracija',
      filterLocation: 'Vieta',
    },
    contact: {
      eyebrow: '08 · Kontaktai',
      title: 'Susisiekite su mumis.',
      subtitle: 'Patogioje vietoje šalia Vilniaus vakarinio aplinkkelio.',
      openNow: 'Atidaryta dabar',
      closedNow: 'Šiuo metu uždaryta',
      vilniusTimeLabel: 'Vilniaus laiku',
      addressLabel: 'Adresas',
      phoneLabel: 'Telefonas',
      emailLabel: 'El. paštas',
      hoursLabel: 'Darbo laikas',
      detailsLabel: 'Rekvizitai',
      companyCodeLabel: 'Įmonės kodas',
      vatCodeLabel: 'PVM mokėtojo kodas',
      callBtn: 'Skambinti',
      emailBtn: 'Rašyti el. laišką',
      directionsBtn: 'Gauti nuorodas',
      bookBtn: 'Registruotis vizitui',
    },
    parking: {
      eyebrow: 'Papildoma paslauga',
      title: 'Autvadita Parking',
      subtitle: 'Automobilių stovėjimo vietų nuoma aptvertoje, apšviestoje ir saugomoje aikštelėje Vilniuje.',
      body1:
        'UAB „Autvadita“ administruoja saugomą automobilių stovėjimo aikštelę adresu Sietyno g. 6, Vilnius. Teritorija pritaikyta tiek lengvųjų automobilių, tiek mikroautobusų ilgalaikiam ir trumpalaikiam statymui.',
      body2:
        'Dėl laisvų vietų ir aktualių sąlygų prašome teirautis tiesiogiai telefonu arba el. paštu.',
      features: [
        {
          title: 'Aptverta ir apšviesta teritorija',
          desc: 'Aiškiai pažymėta, apšviesta aikštelė patogioje vietoje šalia vakarinio aplinkkelio.',
        },
        {
          title: 'Automatinė vartų sistema',
          desc: 'Į teritoriją patenka tik registruoti klientai, užtikrinant kontroliuojamą prieigą.',
        },
        {
          title: 'Trumpalaikė ir ilgalaikė nuoma',
          desc: 'Lankstūs sprendimai tiek kelioms dienoms, tiek mėnesiniam automobilio laikymui.',
        },
      ],
      contactNote: 'Dėl laisvų vietų kreipkitės: +370 686 95 047 arba servisas@autvadita.lt',
    },
    euProjects: {
      eyebrow: 'Projektinė veikla',
      title: 'ES projektai',
      subtitle: 'Europos Sąjungos lėšomis bendrai finansuojamos iniciatyvos, kuriose dalyvavo UAB „Autvadita“.',
      projects: [
        {
          code: '09.4.1-ESFA-T-736-01-0010',
          title: '„Darbo praktikos įgijimas mokymosi metu“',
          desc: 'Bendradarbiavimas su Vilniaus automechanikos ir verslo mokykla įgyvendinant Europos socialinio fondo finansuojamą pameistrystės ir praktikos projektą, suteikiantį būsimiems specialistams realios darbo praktikos.',
        },
        {
          code: 'NextGenerationEU · „Naujos kartos Lietuva“',
          title: '„Investicinė parama saulės elektrinėms sausumoje“',
          desc: 'Dalyvavimas jungtiniame projekte, finansuojamame Europos Sąjungos ekonomikos gaivinimo ir atsparumo didinimo priemonės „NextGenerationEU“ lėšomis pagal planą „Naujos kartos Lietuva“, siekiant tvaresnio energijos vartojimo.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Teisinė informacija',
      title: 'Privatumo politika ir pranešimai',
      subtitle: 'UAB „Autvadita“ (įm. k. 126272318) asmens duomenų tvarkymo ir slapukų nuostatos.',
      sections: [
        {
          heading: '1. Duomenų valdytojas',
          paragraphs: [
            'Asmens duomenų valdytojas yra UAB „Autvadita“, įmonės kodas 126272318, PVM mokėtojo kodas LT100003230912, buveinės adresas Sietyno g. 8E, LT-04304 Vilnius, el. paštas servisas@autvadita.lt, tel. +370 686 95 047.',
          ],
        },
        {
          heading: '2. Privatumo pranešimas apie telefoninių pokalbių įrašymą',
          paragraphs: [
            'Siekiant užtikrinti kokybišką klientų aptarnavimą, tiksliai fiksuoti užsakymus bei apsaugoti šalių teisėtus interesus, telefoniniai pokalbiai su UAB „Autvadita“ gali būti įrašomi.',
            'Prieš pradedant pokalbį klientas informuojamas apie galimą įrašymą. Tęsdami pokalbį išreiškiate sutikimą arba galite kreiptis raštu el. paštu servisas@autvadita.lt.',
          ],
        },
        {
          heading: '3. Registracijos užklausos ir kontaktų duomenys',
          paragraphs: [
            'Užklausos formoje pateikti duomenys (vardas, telefono numeris, el. paštas, automobilio informacija ir gedimo aprašymas) tvarkomi tik tam, kad galėtume atsakyti į užklausą ir suderinti vizito laiką.',
            'Forma paruošia laišką jūsų el. pašto programoje. Duomenys perduodami servisui tik jums išsiuntus laišką. Svetainės forma jų į serverį nesiunčia.',
          ],
        },
        {
          heading: '4. Slapukų naudojimas',
          paragraphs: [
            'Svetainėje naudojami būtinieji techniniai slapukai (pvz., pasirinktos kalbos išsaugojimui). Analitikos ar kiti neprivalomi slapukai aktyvuojami tik gavus jūsų sutikimą slapukų nustatymų lange.',
          ],
        },
        {
          heading: '5. Nepriklausomo specialisto pranešimas',
          paragraphs: [
            'UAB „Autvadita“ yra nepriklausomas BMW ir MINI automobilių servisas ir nėra oficialus BMW AG, MINI ar jų įgaliotasis atstovas. Prekių ženklai minimi tik nurodant aptarnaujamų automobilių markes.',
          ],
        },
      ],
    },
    cookie: {
      title: 'Slapukų nustatymai',
      description: 'Galite pasirinkti, kuriuos slapukus leidžiate naudoti šioje svetainėje.',
      necessaryTitle: 'Būtinieji slapukai',
      necessaryDesc: 'Reikalingi pagrindinėms svetainės funkcijoms ir pasirinktai kalbai išsaugoti.',
      necessaryStatus: 'Visada aktyvūs',
      analyticsTitle: 'Analitiniai slapukai',
      analyticsDesc: 'Padeda suprasti, kaip lankytojai naudojasi svetaine (demonstracinėje versijoje nenaudojama).',
      saveBtn: 'Išsaugoti pasirinkimus',
      acceptAllBtn: 'Priimti visus',
      closeBtn: 'Uždaryti',
      savedNotice: 'Pasirinkimai išsaugoti.',
    },
    footer: {
      description:
        'Nepriklausomas specializuotas BMW ir MINI automobilių servisas Vilniuje. Diagnostika, techninė priežiūra ir remontas.',
      navHeading: 'Navigacija',
      servicesHeading: 'Paslaugos',
      contactHeading: 'Kontaktai',
      legalHeading: 'Informacija',
      privacyLink: 'Privatumo politika',
      cookiesLink: 'Slapukų nustatymai',
      parkingLink: 'Autvadita Parking',
      euProjectsLink: 'ES projektai',
      backToTop: 'Į viršų',
      disclaimer:
        '„Autvadita“ yra nepriklausomas BMW ir MINI automobilių servisas. Įmonė nepretenduoja į oficialaus gamintojo atstovo statusą ir nėra susijusi su BMW AG ar MINI. Visi prekių ženklai naudojami tik aptarnaujamų automobilių identifikavimui.',
      rights: 'Visos teisės saugomos.',
    },
    notFound: {
      code: '404',
      title: 'Puslapis nerastas.',
      body: 'Atsiprašome, tačiau ieškomas puslapis neegzistuoja arba buvo perkeltas.',
      homeBtn: 'Grįžti į pradžią',
      servicesBtn: 'Mūsų paslaugos',
    },
  },
  ru: {
    meta: {
      homeTitle: 'Сервис BMW и MINI в Вильнюсе | AUTVADITA',
      homeDescription:
        'Специализированный сервис BMW и MINI в Вильнюсе. Компьютерная диагностика, ремонт двигателей, ходовой части и электроники. Запишитесь на визит.',
    },
    nav: {
      home: 'Главная',
      services: 'Услуги',
      about: 'О нас',
      gallery: 'Галерея',
      faq: 'Вопросы',
      contact: 'Контакты',
      book: 'Записаться',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      call: 'Позвонить',
    },
    hero: {
      eyebrow: 'Специализированный автосервис · Вильнюс',
      titleLine1: 'Сервис BMW и MINI',
      titleLine2: 'в Вильнюсе.',
      subtitle:
        'Профессиональная диагностика, техническое обслуживание и ремонт. Специализированный уход и внимание к каждой детали вашего автомобиля.',
      primaryCta: 'Записаться на визит',
      secondaryCta: 'Наши услуги',
      ratingLabel: 'отзывов в Google',
      scrollLabel: 'Листать вниз',
      heroImgAlt:
        'Темно-графитовый BMW M4 купе в современном автосервисе (иллюстративное фото)',
    },
    trust: {
      items: [
        {
          num: '01',
          title: 'Специализация BMW и MINI',
          subtitle: 'Независимый сервис, сфокусированный только на этих марках',
        },
        {
          num: '02',
          title: 'Профессиональная диагностика',
          subtitle: 'Точный анализ электронных и механических систем',
        },
        {
          num: '03',
          title: 'Гарантия на работы',
          subtitle: 'Ответственный подход и контроль качества',
        },
        {
          num: '04',
          title: '1 900+ отзывов в Google',
          subtitle: 'Рейтинг 4,8 / 5 на платформе Google',
        },
      ],
    },
    services: {
      eyebrow: '01 · Услуги',
      titleLine1: 'Специализированный уход',
      titleLine2: 'для вашего автомобиля.',
      subtitle:
        'От планового технического обслуживания до сложного ремонта двигателя и электроники.',
      allServicesBtn: 'Все услуги',
      moreDetails: 'Подробнее',
      filterAll: 'Все',
      filterDiagnostics: 'Диагностика и очистка',
      filterMechanical: 'Механика и шасси',
      filterElectronics: 'Электроника и кодирование',
      filterMaintenance: 'ТО и климат',
      detailSymptomsTitle: 'Частые симптомы',
      detailProcessTitle: 'Как выполняется услуга',
      detailFaqTitle: 'Связанные вопросы',
      detailRelatedTitle: 'Связанные услуги',
      detailBookCta: 'Записаться на услугу',
      detailBookNote:
        'Это предварительная заявка. Точное время визита, объем и стоимость работ подтверждаются по телефону.',
      detailBack: 'Ко всем услугам',
      noPricesNote:
        'Стоимость и сроки зависят от конкретной модели и результатов диагностики и согласовываются до начала работ.',
    },
    about: {
      eyebrow: '02 · О нас',
      titleLine1: 'Опыт, которому можно',
      titleLine2: 'доверять.',
      p1: '«Autvadita» — специализированный сервис автомобилей BMW и MINI в Вильнюсе. Наша команда постоянно углубляет знания и применяет современные решения в области диагностики и ремонта.',
      p2: 'Каждому автомобилю мы уделяем индивидуальное внимание, стремясь точно определить причину неисправности и предложить оптимальное решение.',
      benefits: [
        'Специализированные знания BMW и MINI',
        'Современное диагностическое оборудование',
        'Индивидуальный подход к каждому автомобилю',
        'Гарантия на выполненные работы',
      ],
      cta: 'Подробнее о нас',
      imgAlt:
        'Специалист автосервиса работает с моторным отсеком BMW (иллюстративное фото)',
      pageTitle: 'Специализированный сервис BMW и MINI в Вильнюсе.',
      pageSubtitle:
        'UAB „Autvadita“ расположена по адресу Sietyno g. 8E, рядом с западной объездной дорогой Вильнюса.',
      dpfTitle: 'Специализированная очистка фильтров DPF/FAP',
      dpfBody:
        'Помимо обслуживания и ремонта BMW и MINI, компания также развивает направление «DPFservisas» по очистке и восстановлению сажевых фильтров DPF/FAP и катализаторов на специализированном оборудовании.',
      independentTitle: 'Принцип независимого специалиста',
      independentBody:
        'Мы являемся независимым автосервисом BMW и MINI. Мы работаем по технической документации с прозрачным согласованием всех работ и не претендуем на статус официального дилера BMW AG или MINI.',
    },
    cinematic: {
      line1: 'Точность.',
      line2: 'Опыт.',
      line3: 'Ответственность.',
      imgAlt:
        'Крупный план передней LED-фары и решетки темного BMW (иллюстративное фото)',
    },
    process: {
      eyebrow: '03 · Процесс',
      title: 'Как проходит ремонт автомобиля?',
      subtitle: 'Понятный путь от первого обращения до выдачи автомобиля.',
      steps: [
        {
          num: '01',
          title: 'Запись',
          desc: 'Свяжитесь с нами по телефону или заполните форму заявки онлайн.',
        },
        {
          num: '02',
          title: 'Диагностика',
          desc: 'Оцениваем техническое состояние автомобиля и определяем причину неисправности.',
        },
        {
          num: '03',
          title: 'Согласование работ',
          desc: 'Обсуждаем необходимые работы, их стоимость и сроки выполнения.',
        },
        {
          num: '04',
          title: 'Выдача автомобиля',
          desc: 'По завершении согласованных работ сообщаем о готовности автомобиля.',
        },
      ],
    },
    reviews: {
      eyebrow: '04 · Отзывы',
      title: 'Доверие клиентов.',
      summarySub: 'отзывов на платформе Google',
      readAllBtn: 'Читать все отзывы',
      verifiedNoteTitle: 'Только реальные проверяемые отзывы',
      verifiedNoteBody:
        'На сайте мы не публикуем вымышленные отзывы или имена. Все оценки клиентов доступны напрямую в официальном профиле UAB „Autvadita“ на Google Maps.',
      cards: [
        {
          title: 'Проверяемый рейтинг Google',
          body: 'Оценка 4,8 из 5 и более 1 900 реальных отзывов водителей в одном месте на платформе Google.',
          cta: 'Открыть профиль Google',
        },
        {
          title: 'Прозрачное согласование',
          body: 'Клиенты ценят понятную коммуникацию: все необходимые работы и их стоимость всегда согласовываются до начала ремонта.',
          cta: 'Читать отзывы клиентов',
        },
        {
          title: 'Оставьте свой отзыв',
          body: 'Уже обслуживались в «Autvadita»? Ваша реальная оценка в Google Maps помогает другим владельцам BMW и MINI.',
          cta: 'Оценить в Google Maps',
        },
      ],
    },
    gallery: {
      eyebrow: '05 · Галерея',
      title: 'Галерея наших работ.',
      subtitle: 'Эстетика сервиса, процессы диагностики и инженерная точность.',
      illustrativeNotice:
        'Примечание: в данной демонстрационной версии используются иллюстративные фотографии высокого разрешения, передающие атмосферу сервиса BMW и MINI. Они не представлены как конкретные выполненные проекты клиентов.',
      illustrativeTag: 'Иллюстративное фото',
      viewAllBtn: 'Вся галерея',
      filterAll: 'Все',
      filterVehicles: 'Автомобили',
      filterDiagnostics: 'Диагностика',
      filterEngine: 'Двигатель',
      filterDetails: 'Детали',
      closeLightbox: 'Закрыть просмотр',
      prevImage: 'Предыдущее фото',
      nextImage: 'Следующее фото',
    },
    booking: {
      eyebrow: '06 · Запись',
      title: 'Запись в сервис',
      subtitle:
        'Заполните форму, и мы свяжемся с вами для согласования удобного времени визита.',
      demoBannerTitle: 'Демонстрационный режим',
      demoBannerBody:
        'Эта форма работает в демонстрационном режиме. Данные не отправляются в сервис «Autvadita» и не сохраняются. Для реальной записи позвоните по телефону +370 686 95 047.',
      requestNotice:
        'Это заявка на запись — окончательное время визита всегда подтверждается командой сервиса.',
      fields: {
        fullName: 'Имя и фамилия',
        fullNamePlaceholder: 'Например, Иван Иванов',
        phone: 'Номер телефона',
        phonePlaceholder: '+370 6XX XXXXX',
        email: 'Эл. почта',
        emailPlaceholder: 'name@example.com',
        brand: 'Марка автомобиля',
        model: 'Модель автомобиля',
        modelPlaceholder: 'Например, 530d xDrive (G30) или Cooper S',
        year: 'Год выпуска',
        yearPlaceholder: 'Например, 2019',
        licensePlate: 'Гос. номер',
        licensePlateOptional: '(необязательно)',
        licensePlatePlaceholder: 'Например, ABC 123',
        service: 'Желаемая услуга',
        servicePlaceholder: 'Выберите услугу',
        date: 'Желаемая дата визита',
        datePlaceholder: 'Выберите рабочий день',
        time: 'Желаемое время',
        timePlaceholder: 'Выберите время',
        description: 'Описание неисправности',
        descriptionPlaceholder:
          'Кратко опишите симптомы, сообщения на приборной панели или требуемое обслуживание.',
        privacy: 'Подтверждаю, что ознакомился с',
        privacyLink: 'политикой конфиденциальности',
      },
      calendar: {
        months: [
          'Январь',
          'Февраль',
          'Март',
          'Апрель',
          'Май',
          'Июнь',
          'Июль',
          'Август',
          'Сентябрь',
          'Октябрь',
          'Ноябрь',
          'Декабрь',
        ],
        weekdays: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
        workingHoursHint: 'График: Пн–Пт, 09:00–18:00. Прошлые даты и выходные недоступны.',
        prevMonth: 'Предыдущий месяц',
        nextMonth: 'Следующий месяц',
        closedDayHint: 'В выходные не работаем',
      },
      validation: {
        fullNameRequired: 'Введите имя и фамилию.',
        phoneRequired: 'Введите номер телефона.',
        phoneInvalid: 'Проверьте формат номера телефона.',
        emailRequired: 'Введите адрес эл. почты.',
        emailInvalid: 'Введите корректный адрес эл. почты.',
        modelRequired: 'Введите модель автомобиля.',
        yearInvalid: 'Введите корректный год выпуска (1990–2026).',
        serviceRequired: 'Выберите желаемую услугу.',
        dateRequired: 'Выберите дату визита.',
        dateInvalid: 'Можно выбрать только будущие рабочие дни (Пн–Пт).',
        timeRequired: 'Выберите желаемое время.',
        descriptionRequired: 'Кратко опишите проблему или нужную услугу.',
        privacyRequired: 'Необходимо подтвердить ознакомление с политикой конфиденциальности.',
      },
      submit: 'Отправить заявку',
      submitting: 'Проверка данных...',
      demoResultTitle: 'Демо-заявка сформирована (не отправлена)',
      demoResultBody:
        'Проверка формы пройдена успешно, однако серверная часть пока не подключена — данные НЕ были отправлены в UAB „Autvadita“. Для реальной записи позвоните или напишите на почту.',
      demoReferenceLabel: 'Код демо-заявки',
      demoReset: 'Заполнить заново',
      callInstead: 'Позвонить +370 686 95 047',
    },
    faq: {
      eyebrow: '07 · Вопросы',
      title: 'Часто задаваемые вопросы',
      subtitle: 'Понятные ответы о нашей специализации, записи и порядке работы.',
      allFaqBtn: 'Все вопросы',
      filterAll: 'Все',
      filterGeneral: 'Общие',
      filterServices: 'Услуги',
      filterBooking: 'Запись',
      filterLocation: 'Адрес',
    },
    contact: {
      eyebrow: '08 · Контакты',
      title: 'Свяжитесь с нами.',
      subtitle: 'Удобное расположение рядом с западной объездной дорогой Вильнюса.',
      openNow: 'Открыто сейчас',
      closedNow: 'Сейчас закрыто',
      vilniusTimeLabel: 'по времени Вильнюса',
      addressLabel: 'Адрес',
      phoneLabel: 'Телефон',
      emailLabel: 'Эл. почта',
      hoursLabel: 'Время работы',
      detailsLabel: 'Реквизиты',
      companyCodeLabel: 'Код предприятия',
      vatCodeLabel: 'Код плательщика НДС',
      callBtn: 'Позвонить',
      emailBtn: 'Написать письмо',
      directionsBtn: 'Маршрут',
      bookBtn: 'Записаться на визит',
    },
    parking: {
      eyebrow: 'Дополнительная услуга',
      title: 'Autvadita Parking',
      subtitle: 'Аренда парковочных мест на огороженной, освещенной и охраняемой территории в Вильнюсе.',
      body1:
        'UAB „Autvadita“ управляет охраняемой парковкой по адресу Sietyno g. 6, Вильнюс. Территория подходит как для легковых автомобилей, так и для микроавтобусов.',
      body2:
        'О наличии свободных мест и актуальных условиях уточняйте напрямую по телефону или электронной почте.',
      features: [
        {
          title: 'Огороженная и освещенная территория',
          desc: 'Удобная локация рядом с западной объездной дорогой Вильнюса.',
        },
        {
          title: 'Автоматические ворота',
          desc: 'Въезд доступен только зарегистрированным клиентам с контролируемым доступом.',
        },
        {
          title: 'Краткосрочная и долгосрочная аренда',
          desc: 'Гибкие варианты как на несколько дней, так и на помесячное хранение.',
        },
      ],
      contactNote: 'По вопросам свободных мест: +370 686 95 047 или servisas@autvadita.lt',
    },
    euProjects: {
      eyebrow: 'Проектная деятельность',
      title: 'Проекты ЕС',
      subtitle: 'Инициативы, софинансируемые Европейским Союзом, в которых участвовала UAB „Autvadita“.',
      projects: [
        {
          code: '09.4.1-ESFA-T-736-01-0010',
          title: '«Приобретение рабочей практики во время обучения»',
          desc: 'Сотрудничество с Вильнюсской школой автомеханики и бизнеса в рамках проекта Европейского социального фонда по организации производственной практики.',
        },
        {
          code: 'NextGenerationEU · «Литва нового поколения»',
          title: '«Инвестиционная поддержка солнечных электростанций»',
          desc: 'Участие в совместном проекте, финансируемом средствами ЕС NextGenerationEU по плану «Литва нового поколения».',
        },
      ],
    },
    privacy: {
      eyebrow: 'Правовая информация',
      title: 'Политика конфиденциальности',
      subtitle: 'Положения об обработке персональных данных и файлах cookie UAB „Autvadita“ (код 126272318).',
      sections: [
        {
          heading: '1. Контроллер данных',
          paragraphs: [
            'Контроллером персональных данных является UAB „Autvadita“, код предприятия 126272318, код НДС LT100003230912, адрес Sietyno g. 8E, LT-04304 Вильнюс, эл. почта servisas@autvadita.lt, тел. +370 686 95 047.',
          ],
        },
        {
          heading: '2. Уведомление о записи телефонных разговоров',
          paragraphs: [
            'В целях обеспечения качества обслуживания и защиты законных интересов сторон телефонные разговоры с UAB „Autvadita“ могут записываться.',
            'Продолжая разговор после уведомления, вы выражаете согласие, либо можете обратиться письменно по адресу servisas@autvadita.lt.',
          ],
        },
        {
          heading: '3. Данные заявок и контактов',
          paragraphs: [
            'Данные, указанные в форме записи, предназначены исключительно для ответа на запрос и согласования времени визита.',
            'Форма подготавливает письмо в вашем почтовом приложении. Данные передаются сервису после отправки письма вами. Сама форма не отправляет их на сервер.',
          ],
        },
        {
          heading: '4. Использование файлов cookie',
          paragraphs: [
            'На сайте используются необходимые технические файлы cookie (например, для сохранения выбранного языка). Необязательные cookie активируются только с вашего согласия.',
          ],
        },
        {
          heading: '5. Статус независимого сервиса',
          paragraphs: [
            'UAB „Autvadita“ является независимым сервисом BMW и MINI и не является официальным представителем BMW AG или MINI. Товарные знаки упоминаются исключительно для обозначения обслуживаемых марок.',
          ],
        },
      ],
    },
    cookie: {
      title: 'Настройки файлов cookie',
      description: 'Вы можете выбрать, какие файлы cookie разрешены на этом сайте.',
      necessaryTitle: 'Необходимые cookie',
      necessaryDesc: 'Нужны для базовой работы сайта и сохранения выбранного языка.',
      necessaryStatus: 'Всегда активны',
      analyticsTitle: 'Аналитические cookie',
      analyticsDesc: 'Помогают понять, как посетители используют сайт (в демо-версии не активны).',
      saveBtn: 'Сохранить выбор',
      acceptAllBtn: 'Принять все',
      closeBtn: 'Закрыть',
      savedNotice: 'Настройки сохранены.',
    },
    footer: {
      description:
        'Независимый специализированный сервис автомобилей BMW и MINI в Вильнюсе. Диагностика, обслуживание и ремонт.',
      navHeading: 'Навигация',
      servicesHeading: 'Услуги',
      contactHeading: 'Контакты',
      legalHeading: 'Информация',
      privacyLink: 'Политика конфиденциальности',
      cookiesLink: 'Настройки cookie',
      parkingLink: 'Autvadita Parking',
      euProjectsLink: 'Проекты ЕС',
      backToTop: 'Наверх',
      disclaimer:
        '«Autvadita» является независимым автосервисом BMW и MINI. Компания не претендует на статус официального представителя производителя и не аффилирована с BMW AG или MINI. Товарные знаки используются только для идентификации обслуживаемых автомобилей.',
      rights: 'Все права защищены.',
    },
    notFound: {
      code: '404',
      title: 'Страница не найдена.',
      body: 'К сожалению, запрашиваемая страница не существует или была перемещена.',
      homeBtn: 'На главную',
      servicesBtn: 'Наши услуги',
    },
  },
};
