import { FaqItem, GalleryItem, ServiceItem } from '../types';
import { MEDIA_ASSETS } from './siteConfig';

export const SERVICES: ServiceItem[] = [
  {
    id: 'diagnostics',
    slug: 'kompiuterine-diagnostika',
    number: '01',
    category: 'diagnostics',
    featuredSpan: 'wide',
    image: MEDIA_ASSETS.diagnosticsEcu,
    imagePosition: 'center',
    schematic: 'diagnostics',
    imageAlt: {
      lt: 'BMW kompiuterinės diagnostikos įranga moderniame autoservise (iliustracinė nuotrauka)',
      ru: 'Оборудование компьютерной диагностики BMW в современном автосервисе (иллюстративное фото)',
    },
    title: {
      lt: 'Kompiuterinė diagnostika',
      ru: 'Компьютерная диагностика',
    },
    shortDescription: {
      lt: 'BMW ir MINI automobilių elektroninių sistemų diagnostika, gedimų nustatymas ir jų priežasčių analizė.',
      ru: 'Диагностика электронных систем BMW и MINI, выявление неисправностей и анализ их причин.',
    },
    fullDescription: {
      lt: [
        'Šiuolaikiniuose BMW ir MINI automobiliuose veikia dešimtys tarpusavyje susijusių elektroninių valdymo blokų. Tiksli diagnostika prasideda ne tik nuo klaidų kodų nuskaitymo, bet ir nuo gyvų parametrų analizės bei tikrosios gedimo priežasties nustatymo.',
        'Atliekame išsamią variklio, pavarų dėžės, važiuoklės, saugos, komforto ir multimedijos sistemų patikrą naudodami BMW ir MINI automobiliams pritaikytą diagnostikos įrangą.',
      ],
      ru: [
        'В современных автомобилях BMW и MINI работают десятки взаимосвязанных электронных блоков управления. Точная диагностика — это не просто чтение кодов ошибок, а анализ текущих параметров и поиск первопричины неисправности.',
        'Выполняем комплексную проверку систем двигателя, коробки передач, ходовой части, безопасности, комфорта и мультимедиа с применением специализированного оборудования для BMW и MINI.',
      ],
    },
    symptoms: [
      { lt: 'Prietaisų skydelyje užsidegę įspėjamieji signalai (Check Engine, ABS, DSC ar kt.)', ru: 'Предупреждающие индикаторы на приборной панели (Check Engine, ABS, DSC и др.)' },
      { lt: 'Netolygus variklio darbas, galios sumažėjimas arba padidėjusios sąnaudos', ru: 'Неровная работа двигателя, потеря мощности или повышенный расход топлива' },
      { lt: 'Elektroninių komforto ar pagalbos vairuotojui sistemų sutrikimai', ru: 'Сбои в работе электронных систем комфорта и ассистентов водителя' },
      { lt: 'Automobilio patikra prieš perkant arba prieš ilgesnę kelionę', ru: 'Проверка автомобиля перед покупкой или дальней поездкой' },
    ],
    process: [
      {
        title: { lt: 'Pirminis pokalbis', ru: 'Первичная консультация' },
        description: { lt: 'Išklausome pastebėtus simptomus ir eksploatacijos aplinkybes.', ru: 'Уточняем наблюдаемые симптомы и условия их появления.' },
      },
      {
        title: { lt: 'Sistemų nuskaitymas', ru: 'Сканирование систем' },
        description: { lt: 'Tikriname visus valdymo blokus ir jų tarpusavio ryšius.', ru: 'Проверяем все блоки управления и связь между ними.' },
      },
      {
        title: { lt: 'Parametrų analizė', ru: 'Анализ параметров' },
        description: { lt: 'Įvertiname daviklių bei mazgų realaus laiko duomenis ir gedimo priežastį.', ru: 'Оцениваем показания датчиков и узлов в реальном времени.' },
      },
      {
        title: { lt: 'Aiškus planas', ru: 'Понятный план' },
        description: { lt: 'Pateikiame diagnostikos išvadas ir suderiname tolimesnius sprendimus.', ru: 'Предоставляем заключение и согласовываем дальнейшие действия.' },
      },
    ],
    faqs: [
      {
        question: { lt: 'Ar diagnostika apima tik klaidų ištrynimą?', ru: 'Включает ли диагностика только сброс ошибок?' },
        answer: {
          lt: 'Ne. Klaidų ištrynimas nepašalina problemos priežasties. Analizuojame sistemos duomenis ir padedame nustatyti konkretų gedimo šaltinį.',
          ru: 'Нет. Удаление ошибок не устраняет причину неисправности. Мы анализируем данные систем и выявляем источник проблемы.',
        },
      },
      {
        question: { lt: 'Ar galima atlikti diagnostiką prieš automobilio pirkimą?', ru: 'Можно ли выполнить диагностику перед покупкой автомобиля?' },
        answer: {
          lt: 'Taip, galite užsiregistruoti išsamiai elektroninių sistemų bei techninės būklės patikrai.',
          ru: 'Да, вы можете записаться на комплексную проверку электронных систем и технического состояния.',
        },
      },
    ],
    relatedSlugs: ['elektronikos-remontas', 'programavimas-ir-kodavimas', 'variklio-remontas'],
  },
  {
    id: 'engine',
    slug: 'variklio-remontas',
    number: '02',
    category: 'mechanical',
    featuredSpan: 'standard',
    image: MEDIA_ASSETS.enginePrecision,
    imagePosition: 'center',
    schematic: 'engine',
    imageAlt: {
      lt: 'Preciziškas šešių cilindrų BMW variklio agregatas ant darbastalio (iliustracinė nuotrauka)',
      ru: 'Шестицилиндровый двигатель BMW на рабочем столе сервиса (иллюстративное фото)',
    },
    title: {
      lt: 'Variklio remontas',
      ru: 'Ремонт двигателя',
    },
    shortDescription: {
      lt: 'Variklių remontas, paskirstymo grandinių keitimas, indėklų keitimas ir kitų variklio gedimų šalinimas.',
      ru: 'Ремонт двигателей, замена цепей ГРМ, замена вкладышей и устранение других неисправностей.',
    },
    fullDescription: {
      lt: [
        'Atliekame benzininių ir dyzelinių BMW bei MINI variklių diagnostiką, prevencinę priežiūrą ir sudėtingus remonto darbus pagal gamintojo techninius reikalavimus.',
        'Specializuojamės paskirstymo grandinių, alkūninio veleno ir švaistiklio indėklų keitime, alyvos ir aušinimo skysčio nuotėkių šalinime bei variklio mechaninių mazgų atnaujinime.',
      ],
      ru: [
        'Выполняем диагностику, профилактическое обслуживание и сложный ремонт бензиновых и дизельных двигателей BMW и MINI в соответствии с техническими требованиями производителя.',
        'Специализируемся на замене цепей ГРМ, шатунных и коренных вкладышей, устранении течей масла и охлаждающей жидкости, а также ремонте механических узлов.',
      ],
    },
    symptoms: [
      { lt: 'Neįprasti metaliniai garsai ar ūžimas šalto užvedimo metu', ru: 'Посторонние металлические звуки или шум при холодном запуске' },
      { lt: 'Padidėjusios alyvos sąnaudos arba pastebimi nuotėkiai', ru: 'Повышенный расход масла или видимые следы утечки' },
      { lt: 'Variklio vibracija, nestabilus laisvos eigos darbas ar galios kritimas', ru: 'Вибрации двигателя, нестабильный холостой ход или потеря мощности' },
      { lt: 'Rekomenduojama prevencinė paskirstymo grandinės ar indėklų patikra', ru: 'Плановая профилактическая проверка цепи ГРМ или вкладышей' },
    ],
    process: [
      {
        title: { lt: 'Gedimo nustatymas', ru: 'Диагностика неисправности' },
        description: { lt: 'Atliekame akustinę, kompiuterinę ir mechaninę variklio patikrą.', ru: 'Проводим компьютерную, акустическую и механическую проверку.' },
      },
      {
        title: { lt: 'Sąmatos suderinimas', ru: 'Согласование работ' },
        description: { lt: 'Aptariame reikalingus darbus, atsargines dalis ir terminus.', ru: 'Обсуждаем объем работ, комплектующие и сроки выполнения.' },
      },
      {
        title: { lt: 'Preciziškas remontas', ru: 'Выполнение ремонта' },
        description: { lt: 'Darbus atliekame laikantis gamintojo nustatytų sukimo momentų ir technologijų.', ru: 'Работы выполняются с соблюдением заводских моментов затяжки и регламента.' },
      },
      {
        title: { lt: 'Kontrolinė patikra', ru: 'Контрольная проверка' },
        description: { lt: 'Patikriname sandarumą, parametrus ir paruošiame automobilį atsiėmimui.', ru: 'Проверяем герметичность, рабочие параметры и готовим автомобиль к выдаче.' },
      },
    ],
    faqs: [
      {
        question: { lt: 'Kada verta patikrinti paskirstymo grandinę?', ru: 'Когда стоит проверить цепь ГРМ?' },
        answer: {
          lt: 'Rekomenduojame patikrinti grandinę pastebėjus pašalinius garsus užvedant automobilį arba atliekant profilaktinę variklio patikrą. Tikslią būklę įvertiname apžiūros metu.',
          ru: 'Рекомендуем проверку при появлении посторонних звуков при запуске или в рамках профилактического осмотра. Точное состояние оценивается в сервисе.',
        },
      },
      {
        question: { lt: 'Ar prieš pradedant remontą derinamos kainos?', ru: 'Согласовывается ли стоимость до начала ремонта?' },
        answer: {
          lt: 'Taip, visi būtini darbai ir jų kaina su klientu aptariami bei patvirtinami prieš pradedant remontą.',
          ru: 'Да, все необходимые работы и их стоимость согласовываются с клиентом до начала ремонта.',
        },
      },
    ],
    relatedSlugs: ['isiurbimo-kanalu-valymas', 'kompiuterine-diagnostika', 'technine-prieziura'],
  },
  {
    id: 'chassis',
    slug: 'vaziuokles-remontas',
    number: '03',
    category: 'mechanical',
    featuredSpan: 'standard',
    schematic: 'chassis',
    imageAlt: {
      lt: 'BMW ir MINI važiuoklės bei pakabos schema',
      ru: 'Схема ходовой части и подвески BMW и MINI',
    },
    title: {
      lt: 'Važiuoklės remontas',
      ru: 'Ремонт ходовой части',
    },
    shortDescription: {
      lt: 'Pakabos, amortizatorių, svirčių ir kitų važiuoklės komponentų patikra bei remontas.',
      ru: 'Проверка и ремонт подвески, амортизаторов, рычагов и других элементов ходовой части.',
    },
    fullDescription: {
      lt: [
        'BMW ir MINI vairavimo tikslumas tiesiogiai priklauso nuo nepriekaištingos važiuoklės būklės. Net nedidelis sailentblokų ar šarnyrų nusidėvėjimas pakeičia automobilio valdymą ir padangų dėvėjimąsi.',
        'Atliekame kruopščią priekinės ir galinės pakabos patikrą, keičiame amortizatorius, svirtis, šarnyrus, atraminius guolius, stabilizatoriaus traukes ir kitus važiuoklės komponentus.',
      ],
      ru: [
        'Точность управления BMW и MINI напрямую зависит от состояния ходовой части. Даже небольшой износ сайлентблоков или шарниров отражается на управляемости и износе шин.',
        'Выполняем тщательную диагностику передней и задней подвески, замену амортизаторов, рычагов, шаровых опор, опорных подшипников, стоек стабилизатора и других компонентов.',
      ],
    },
    symptoms: [
      { lt: 'Bildesys, girgždėjimas ar kiti garsai važiuojant per nelygumus', ru: 'Стуки, скрипы или посторонние звуки при проезде неровностей' },
      { lt: 'Automobilio traukimas į šoną arba nestabilumas didesniu greičiu', ru: 'Увод автомобиля в сторону или неустойчивость на скорости' },
      { lt: 'Netolygus padangų protektoriaus dėvėjimasis', ru: 'Неравномерный износ протектора шин' },
      { lt: 'Vibracijos vairo rate ar kėbule', ru: 'Вибрации на рулевом колесе или кузове' },
    ],
    process: [
      {
        title: { lt: 'Pakabos diagnostika', ru: 'Осмотр подвески' },
        description: { lt: 'Patikriname visus mazgus ant keltuvo ir įvertiname laisvumus.', ru: 'Проверяем все узлы на подъемнике и оцениваем наличие люфтов.' },
      },
      {
        title: { lt: 'Komponentų atranka', ru: 'Подбор деталей' },
        description: { lt: 'Pasiūlome automobiliui tinkamiausias kokybiškas dalis ir aptariame darbus.', ru: 'Подбираем качественные комплектующие и согласовываем объем работ.' },
      },
      {
        title: { lt: 'Keitimas ir remontas', ru: 'Замена и ремонт' },
        description: { lt: 'Keičiame susidėvėjusius komponentus laikantis techninių reikalavimų.', ru: 'Заменяем изношенные детали согласно техническому регламенту.' },
      },
      {
        title: { lt: 'Baigiamasis patikrinimas', ru: 'Финальная проверка' },
        description: { lt: 'Įvertiname mazgų fiksaciją ir rekomenduojame ratų geometrijos patikrą pagal poreikį.', ru: 'Проверяем надежность соединений и при необходимости рекомендуем проверку углов установки колес.' },
      },
    ],
    faqs: [
      {
        question: { lt: 'Ar galima patikrinti važiuoklę profilaktiškai?', ru: 'Можно ли пройти профилактическую проверку ходовой части?' },
        answer: {
          lt: 'Taip, rekomenduojame važiuoklę patikrinti reguliarios techninės priežiūros metu arba keičiant sezonines padangas.',
          ru: 'Да, рекомендуем проверять подвеску во время планового обслуживания или сезонной смены шин.',
        },
      },
    ],
    relatedSlugs: ['stabdziu-sistemos-remontas', 'paskirstymo-deziu-remontas', 'technine-prieziura'],
  },
  {
    id: 'xdrive',
    slug: 'paskirstymo-deziu-remontas',
    number: '04',
    category: 'mechanical',
    featuredSpan: 'standard',
    schematic: 'xdrive',
    imageAlt: {
      lt: 'BMW xDrive paskirstymo dėžės techninė schema',
      ru: 'Техническая схема раздаточной коробки BMW xDrive',
    },
    title: {
      lt: 'Paskirstymo dėžių remontas',
      ru: 'Ремонт раздаточных коробок',
    },
    shortDescription: {
      lt: 'Specializuota BMW xDrive paskirstymo dėžių diagnostika ir remontas.',
      ru: 'Специализированная диагностика и ремонт раздаточных коробок BMW xDrive.',
    },
    fullDescription: {
      lt: [
        'BMW xDrive visų varančiųjų ratų sistema pasižymi tikslumu, tačiau paskirstymo dėžė yra jautri alyvos būklei, skirtingam padangų dėvėjimuisi ir mechaniniam nusidėvėjimui.',
        'Atliekame tikslią paskirstymo dėžių ir jų valdymo pavarų diagnostiką, alyvos keitimą su adaptacijų atstatymu bei kompleksinį mazgo remontą.',
      ],
      ru: [
        'Система полного привода BMW xDrive отличается высокой точностью, однако раздаточная коробка чувствительна к состоянию масла, разнице износа шин и механическим нагрузкам.',
        'Выполняем диагностику раздаточных коробок и сервоприводов, замену масла со сбросом адаптаций и комплексный ремонт узла.',
      ],
    },
    symptoms: [
      { lt: 'Trūkčiojimas ar smūgiai įsibėgėjant bei sukant ratus mažu greičiu', ru: 'Рывки или толчки при разгоне и поворотах на малой скорости' },
      { lt: 'Įspėjamieji 4x4, DSC arba važiuoklės sistemos pranešimai', ru: 'Сообщения об ошибках 4x4, DSC или системы стабилизации' },
      { lt: 'Neįprastas ūžimas ar vibracijos iš automobilio apačios', ru: 'Посторонний гул или вибрации снизу автомобиля' },
    ],
    process: [
      {
        title: { lt: 'xDrive diagnostika', ru: 'Диагностика xDrive' },
        description: { lt: 'Patikriname klaidų istoriją, alyvos būklę ir pavaros darbą.', ru: 'Проверяем коды неисправностей, состояние масла и работу привода.' },
      },
      {
        title: { lt: 'Padangų ir mazgų įvertinimas', ru: 'Оценка сопутствующих узлов' },
        description: { lt: 'Įvertiname, ar gedimą sukėlė ne vienoda padangų rida ar kiti veiksniai.', ru: 'Определяем возможные причины износа, включая состояние шин и дисков.' },
      },
      {
        title: { lt: 'Remontas arba priežiūra', ru: 'Ремонт или обслуживание' },
        description: { lt: 'Atliekame suderintą paskirstymo dėžės remontą arba alyvos keitimą.', ru: 'Выполняем согласованный ремонт узла или замену масла.' },
      },
      {
        title: { lt: 'Adaptacija ir patikra', ru: 'Адаптация и проверка' },
        description: { lt: 'Atliekame kalibravimą bei bandomąjį sistemos patikrinimą.', ru: 'Проводим калибровку и контрольную проверку работы системы.' },
      },
    ],
    faqs: [
      {
        question: { lt: 'Ar paskirstymo dėžei reikia keisti alyvą?', ru: 'Нужно ли менять масло в раздаточной коробке?' },
        answer: {
          lt: 'Taip, savalaikis alyvos keitimas padeda sumažinti vidinių mazgų dėvėjimąsi ir palaikyti sklandų xDrive sistemos veikimą.',
          ru: 'Да, своевременная замена масла снижает износ внутренних деталей и помогает поддерживать корректную работу системы xDrive.',
        },
      },
    ],
    relatedSlugs: ['vaziuokles-remontas', 'kompiuterine-diagnostika', 'technine-prieziura'],
  },
  {
    id: 'brakes',
    slug: 'stabdziu-sistemos-remontas',
    number: '05',
    category: 'mechanical',
    featuredSpan: 'wide',
    image: MEDIA_ASSETS.brakeChassis,
    imagePosition: 'center',
    schematic: 'brakes',
    imageAlt: {
      lt: 'Ventiliuojamas stabdžių diskas ir kaltinis ratlankis dirbtuvėse (iliustracinė nuotrauka)',
      ru: 'Вентилируемый тормозной диск и кованый диск в сервисе (иллюстративное фото)',
    },
    title: {
      lt: 'Stabdžių sistemos remontas',
      ru: 'Ремонт тормозной системы',
    },
    shortDescription: {
      lt: 'Stabdžių diskų, kaladėlių ir kitų stabdžių sistemos komponentų patikra bei keitimas.',
      ru: 'Проверка и замена тормозных дисков, колодок и других компонентов тормозной системы.',
    },
    fullDescription: {
      lt: [
        'Stabdžių sistema yra viena svarbiausių automobilio saugos sistemų. Atliekame kruopščią diskų, kaladėlių, suportų, stabdžių žarnelių ir skysčio patikrą.',
        'Keisdami komponentus išvalome tvirtinimo vietas, patikriname kreipiančiąsias, pakeičiame nusidėvėjimo daviklius ir atliekame sistemos nuorinimą bei patikrą.',
      ],
      ru: [
        'Тормозная система — ключевой элемент безопасности автомобиля. Проводим тщательную проверку дисков, колодок, суппортов, тормозных шлангов и жидкости.',
        'При замене очищаем посадочные места, обслуживаем направляющие, устанавливаем датчики износа и выполняем проверку герметичности и прокачку системы.',
      ],
    },
    symptoms: [
      { lt: 'Cypimas, metalinis trynimosi garsas arba pranešimas apie nusidėvėjusias kaladėles', ru: 'Скрип, металлический звук или предупреждение об износе колодок' },
      { lt: 'Vibracija vairo rate ar stabdžių pedale stabdant', ru: 'Вибрации на руле или педали тормоза при торможении' },
      { lt: 'Minkštesnis stabdžių pedalas arba ilgesnis stabdymo kelias', ru: 'Мягкая педаль тормоза или увеличение тормозного пути' },
      { lt: 'Automobilio krypties pokytis stabdymo metu', ru: 'Увод автомобиля в сторону при торможении' },
    ],
    process: [
      {
        title: { lt: 'Vizuali ir matavimo patikra', ru: 'Замеры и осмотр' },
        description: { lt: 'Išmatuojame diskų ir kaladėlių likutį, patikriname suportus bei žarneles.', ru: 'Измеряем износ дисков и колодок, проверяем суппорты и шланги.' },
      },
      {
        title: { lt: 'Sprendimo aptarimas', ru: 'Согласование' },
        description: { lt: 'Pasiūlome automobiliui tinkamus komponentus ir suderiname keitimo apimtį.', ru: 'Подбираем подходящие детали и согласовываем объем работ.' },
      },
      {
        title: { lt: 'Komponentų keitimas', ru: 'Замена компонентов' },
        description: { lt: 'Montuojame dalis, sutepame kreipiančiąsias ir keičiame daviklius.', ru: 'Устанавливаем детали, обслуживаем направляющие и датчики износа.' },
      },
      {
        title: { lt: 'Saugos patikra', ru: 'Проверка безопасности' },
        description: { lt: 'Tikriname stabdymo tolygumą ir hidraulinės sistemos sandarumą.', ru: 'Проверяем равномерность торможения и герметичность системы.' },
      },
    ],
    faqs: [
      {
        question: { lt: 'Ar reikia keisti stabdžių skystį?', ru: 'Нужно ли менять тормозную жидкость?' },
        answer: {
          lt: 'Taip, stabdžių skystis laikui bėgant sugeria drėgmę, todėl jo būklę svarbu tikrinti ir keisti pagal gamintojo reglamentą.',
          ru: 'Да, тормозная жидкость со временем накапливает влагу, поэтому важно проверять ее состояние и менять по регламенту производителя.',
        },
      },
    ],
    relatedSlugs: ['vaziuokles-remontas', 'technine-prieziura', 'kompiuterine-diagnostika'],
  },
  {
    id: 'electronics',
    slug: 'elektronikos-remontas',
    number: '06',
    category: 'electronics',
    featuredSpan: 'standard',
    schematic: 'electronics',
    imageAlt: {
      lt: 'BMW ir MINI elektros sistemos ir elektronikos mazgų schema',
      ru: 'Схема электросистемы и электронных модулей BMW и MINI',
    },
    title: {
      lt: 'Elektronikos remontas',
      ru: 'Ремонт электроники',
    },
    shortDescription: {
      lt: 'Elektros instaliacijos, elektroninių sistemų ir elektros mazgų diagnostika bei remontas.',
      ru: 'Диагностика и ремонт электропроводки, электронных систем и электрооборудования.',
    },
    fullDescription: {
      lt: [
        'Atliekame sudėtingų BMW ir MINI elektros instaliacijos bei elektroninių modulių gedimų paiešką ir remontą.',
        'Diagnozuojame srovės nuotėkius, maitinimo ir įkrovimo sutrikimus, apšvietimo sistemų, jutiklių, CAN/LIN duomenų perdavimo linijų bei valdymo blokų problemas.',
      ],
      ru: [
        'Выполняем поиск и устранение сложных неисправностей электропроводки и электронных модулей BMW и MINI.',
        'Диагностируем утечки тока, проблемы с зарядкой, освещением, датчиками, шинами передачи данных CAN/LIN и блоками управления.',
      ],
    },
    symptoms: [
      { lt: 'Greitai išsikraunantis akumuliatorius arba srovės nuotėkis', ru: 'Быстрый разряд аккумулятора или утечка тока' },
      { lt: 'Neveikiantys žibintai, parkavimo jutikliai ar komforto funkcijos', ru: 'Неисправности оптики, парктроников или функций комфорта' },
      { lt: 'Protarpiniai elektros sutrikimai ar ryšio klaidos tarp modulių', ru: 'Плавающие сбои электрики или ошибки связи между блоками' },
    ],
    process: [
      {
        title: { lt: 'Elektros grandinių analizė', ru: 'Анализ цепей' },
        description: { lt: 'Naudodami schemas tikriname maitinimo ir ryšio linijas.', ru: 'По электросхемам проверяем цепи питания и связи.' },
      },
      {
        title: { lt: 'Gedimo lokalizavimas', ru: 'Локализация неисправности' },
        description: { lt: 'Nustatome konkretų laidą, jungtį, jutiklį arba modulį.', ru: 'Определяем конкретный участок проводки, разъем, датчик или модуль.' },
      },
      {
        title: { lt: 'Remontas arba keitimas', ru: 'Восстановление узла' },
        description: { lt: 'Kokybiškai atkuriame instaliaciją ar pakeičiame sugedusį mazgą.', ru: 'Восстанавливаем проводку или заменяем неисправный компонент.' },
      },
      {
        title: { lt: 'Funkcinė patikra', ru: 'Функциональный тест' },
        description: { lt: 'Patikriname visų susijusių sistemų veikimą po remonto.', ru: 'Проверяем работу всех связанных систем после ремонта.' },
      },
    ],
    faqs: [
      {
        question: { lt: 'Ar šalinate akumuliatoriaus išsikrovimo problemas?', ru: 'Устраняете ли вы проблемы с разрядом аккумулятора?' },
        answer: {
          lt: 'Taip, atliekame ramybės srovės matavimus ir ieškome energiją vartojančio mazgo ar modulio.',
          ru: 'Да, измеряем ток покоя и находим модуль или цепь, вызывающие повышенное потребление энергии.',
        },
      },
    ],
    relatedSlugs: ['kompiuterine-diagnostika', 'programavimas-ir-kodavimas', 'kondicionavimo-sistemos'],
  },
  {
    id: 'coding',
    slug: 'programavimas-ir-kodavimas',
    number: '07',
    category: 'electronics',
    featuredSpan: 'standard',
    schematic: 'coding',
    imageAlt: {
      lt: 'BMW programavimo ir valdymo blokų kodavimo schema',
      ru: 'Схема программирования и кодирования блоков BMW',
    },
    title: {
      lt: 'Programavimas ir kodavimas',
      ru: 'Программирование и кодирование',
    },
    shortDescription: {
      lt: 'BMW ir MINI automobilių kodavimas, programinės įrangos ir navigacijos sistemų atnaujinimas.',
      ru: 'Кодирование BMW и MINI, обновление программного обеспечения и навигационных систем.',
    },
    fullDescription: {
      lt: [
        'Atliekame BMW ir MINI valdymo blokų programinės įrangos atnaujinimą, individualų funkcijų kodavimą ir naujai sumontuotų elektroninių modulių pririšimą.',
        'Taip pat atnaujiname gamyklinės navigacijos žemėlapius bei pritaikome automobilio nustatymus pagal kliento poreikius ir technines automobilio galimybes.',
      ],
      ru: [
        'Выполняем обновление программного обеспечения блоков управления BMW и MINI, индивидуальное кодирование функций и привязку замененных электронных модулей.',
        'Также обновляем карты штатной навигации и адаптируем настройки автомобиля под ваши задачи и комплектацию.',
      ],
    },
    symptoms: [
      { lt: 'Reikalingas programavimas po valdymo bloko ar mazgo keitimo', ru: 'Необходимо программирование после замены блока управления' },
      { lt: 'Pasenę navigacijos žemėlapiai arba multimedijos sistemos programinė įranga', ru: 'Устаревшие карты навигации или ПО мультимедиа' },
      { lt: 'Noras aktyvuoti arba pritaikyti papildomas komforto funkcijas', ru: 'Желание активировать или настроить функции комфорта' },
    ],
    process: [
      {
        title: { lt: 'Konfigūracijos patikra', ru: 'Проверка комплектации' },
        description: { lt: 'Įvertiname esamas programinės įrangos versijas ir automobilio įrangą.', ru: 'Оцениваем текущие версии ПО и комплектацию автомобиля.' },
      },
      {
        title: { lt: 'Maitinimo stabilizavimas', ru: 'Стабилизация питания' },
        description: { lt: 'Programavimo metu užtikriname stabilią įtampą saugiam blokų darbui.', ru: 'Обеспечиваем стабильное питание бортовой сети на время работ.' },
      },
      {
        title: { lt: 'Programavimas / kodavimas', ru: 'Выполнение работ' },
        description: { lt: 'Atliekame reikiamus atnaujinimus, pririšimą ar parametrų nustatymą.', ru: 'Выполняем обновление, привязку или кодирование параметров.' },
      },
      {
        title: { lt: 'Patikrinimas', ru: 'Проверка' },
        description: { lt: 'Išvalome laikinas klaidų žinutes ir patikriname visų sistemų veikimą.', ru: 'Проверяем корректность работы всех обновленных функций.' },
      },
    ],
    faqs: [
      {
        question: { lt: 'Ar galima atnaujinti navigacijos žemėlapius?', ru: 'Можно ли обновить карты навигации?' },
        answer: {
          lt: 'Taip, atnaujiname BMW ir MINI gamyklinių navigacijos sistemų žemėlapius priklausomai nuo automobilyje sumontuotos multimedijos versijos.',
          ru: 'Да, обновляем карты штатных навигационных систем BMW и MINI в зависимости от версии мультимедиа.',
        },
      },
    ],
    relatedSlugs: ['kompiuterine-diagnostika', 'elektronikos-remontas', 'technine-prieziura'],
  },
  {
    id: 'climate',
    slug: 'kondicionavimo-sistemos',
    number: '08',
    category: 'maintenance',
    featuredSpan: 'standard',
    schematic: 'climate',
    imageAlt: {
      lt: 'Automobilio kondicionavimo ir aušinimo sistemos oro srauto schema',
      ru: 'Схема систем кондиционирования и охлаждения автомобиля',
    },
    title: {
      lt: 'Kondicionavimo sistemos',
      ru: 'Системы кондиционирования',
    },
    shortDescription: {
      lt: 'Automobilio salono šildymo, kondicionavimo ir aušinimo sistemų diagnostika bei remontas.',
      ru: 'Диагностика и ремонт систем отопления, кондиционирования и охлаждения двигателя.',
    },
    fullDescription: {
      lt: [
        'Tinkamai veikiančios aušinimo, šildymo ir kondicionavimo sistemos užtikrina komfortą salone ir patikimą variklio darbinę temperatūrą bet kuriuo metų laiku.',
        'Atliekame sistemos sandarumo patikrą, šaltnešio pildymą, radiatorių, kompresorių, termostatų, siurblių ir salono šildymo komponentų diagnostiką bei remontą.',
      ],
      ru: [
        'Исправные системы охлаждения, отопления и кондиционирования обеспечивают комфорт в салоне и стабильную рабочую температуру двигателя в любое время года.',
        'Выполняем проверку герметичности, обслуживание систем кондиционирования, а также диагностику и ремонт радиаторов, компрессоров, термостатов и насосов.',
      ],
    },
    symptoms: [
      { lt: 'Kondicionierius nebešaldo arba pučia netolygios temperatūros orą', ru: 'Кондиционер слабо охлаждает или подает воздух неравномерной температуры' },
      { lt: 'Nepakankamas salono šildymas šaltuoju metų laiku', ru: 'Недостаточный обогрев салона в холодное время года' },
      { lt: 'Variklio temperatūros svyravimai arba aušinimo skysčio lygio kritimas', ru: 'Колебания температуры двигателя или снижение уровня антифриза' },
    ],
    process: [
      {
        title: { lt: 'Slėgio ir sandarumo patikra', ru: 'Проверка давления' },
        description: { lt: 'Patikriname šaltnešio ar aušinimo sistemos sandarumą bei darbą.', ru: 'Проверяем герметичность контуров и рабочие параметры.' },
      },
      {
        title: { lt: 'Mazgų diagnostika', ru: 'Диагностика узлов' },
        description: { lt: 'Įvertiname kompresoriaus, vožtuvų, ventiliatorių ir radiatorių būklę.', ru: 'Оцениваем состояние компрессора, клапанов, вентиляторов и радиаторов.' },
      },
      {
        title: { lt: 'Remontas arba aptarnavimas', ru: 'Ремонт или обслуживание' },
        description: { lt: 'Šaliname nuotėkius, keičiame detales arba atliekame sistemos aptarnavimą.', ru: 'Устраняем утечки, заменяем компоненты или обслуживаем систему.' },
      },
      {
        title: { lt: 'Temperatūros kontrolė', ru: 'Контроль температуры' },
        description: { lt: 'Patikriname stabilią salono ir variklio temperatūrą.', ru: 'Проверяем стабильность температурного режима.' },
      },
    ],
    faqs: [
      {
        question: { lt: 'Ar tvarkote ir variklio aušinimo sistemas?', ru: 'Вы также ремонтируете системы охлаждения двигателя?' },
        answer: {
          lt: 'Taip, diagnozuojame ir remontuojame tiek salono kondicionavimo bei šildymo, tiek variklio aušinimo sistemas.',
          ru: 'Да, мы обслуживаем и ремонтируем как системы климата салона, так и систему охлаждения двигателя.',
        },
      },
    ],
    relatedSlugs: ['variklio-remontas', 'technine-prieziura', 'elektronikos-remontas'],
  },
  {
    id: 'walnut',
    slug: 'isiurbimo-kanalu-valymas',
    number: '09',
    category: 'diagnostics',
    featuredSpan: 'standard',
    schematic: 'walnut',
    imageAlt: {
      lt: 'Įsiurbimo kanalų valymo Walnut Blasting technologijos schema',
      ru: 'Схема очистки впускных каналов технологией Walnut Blasting',
    },
    title: {
      lt: 'Įsiurbimo kanalų valymas',
      ru: 'Очистка впускных каналов',
    },
    shortDescription: {
      lt: 'Įsiurbimo kanalų valymas naudojant „Walnut Blasting“ technologiją ir graikinių riešutų kevalus.',
      ru: 'Очистка впускных каналов по технологии Walnut Blasting с использованием скорлупы грецкого ореха.',
    },
    fullDescription: {
      lt: [
        'Tiesioginio įpurškimo benzininiuose ir šiuolaikiniuose dyzeliniuose BMW bei MINI varikliuose įsiurbimo kanaluose ilgainiui kaupiasi suodžių ir alyvos nuosėdos. Tai riboja oro srautą ir mažina variklio efektyvumą.',
        '„Walnut Blasting“ technologija naudoja smulkintus graikinių riešutų kevalus, kurie švelniai, bet kruopščiai pašalina nuosėdas nepažeisdami metalinių įsiurbimo kanalų ar vožtuvų paviršiaus.',
      ],
      ru: [
        'В двигателях BMW и MINI со временем во впускных каналах образуются отложения сажи и масла. Это ограничивает воздушный поток и снижает эффективность работы двигателя.',
        'Технология Walnut Blasting с применением дробленой скорлупы грецкого ореха бережно и тщательно удаляет нагар, не повреждая металлические поверхности каналов и клапанов.',
      ],
    },
    symptoms: [
      { lt: 'Netolygus variklio darbas esant laisvosioms apsukoms', ru: 'Нестабильная работа двигателя на холостом ходу' },
      { lt: 'Sumažėjusi trauka ir prastesnė reakcija į akceleratorių', ru: 'Снижение тяги и замедленная реакция на педаль газа' },
      { lt: 'Padidėjusios degalų sąnaudos arba suodžių nuosėdų klaidos', ru: 'Повышенный расход топлива или ошибки по системе впуска' },
    ],
    process: [
      {
        title: { lt: 'Įsiurbimo kolektoriaus nuėmimas', ru: 'Демонтаж коллектора' },
        description: { lt: 'Pasiekiame ir vizualiai įvertiname įsiurbimo kanalų bei vožtuvų būklę.', ru: 'Снимаем коллектор и визуально оцениваем степень загрязнения.' },
      },
      {
        title: { lt: 'Walnut Blasting valymas', ru: 'Очистка Walnut Blasting' },
        description: { lt: 'Uždarose pozicijose išvalome kanalus graikinių riešutų kevalų granulėmis.', ru: 'При закрытых клапанах очищаем каналы скорлупой грецкого ореха.' },
      },
      {
        title: { lt: 'Tarpinių keitimas ir surinkimas', ru: 'Сборка и новые прокладки' },
        description: { lt: 'Kruopščiai išsiurbiame likučius, pakeičiame tarpines ir surenkame sistemą.', ru: 'Тщательно удаляем остатки гранул, меняем прокладки и собираем узел.' },
      },
      {
        title: { lt: 'Patikra ir adaptacija', ru: 'Проверка и адаптация' },
        description: { lt: 'Patikriname oro srauto parametrus ir sklandų variklio darbą.', ru: 'Проверяем параметры расхода воздуха и ровность работы двигателя.' },
      },
    ],
    faqs: [
      {
        question: { lt: 'Ar graikinių riešutų kevalai saugūs varikliui?', ru: 'Безопасна ли очистка скорлупой грецкого ореха?' },
        answer: {
          lt: 'Taip, ši technologija yra švelnesnė už metalo paviršius, todėl veiksmingai pašalina nuosėdas nesubraižydama kanalų ar vožtuvų.',
          ru: 'Да, гранулы мягче металла, поэтому они эффективно удаляют отложения, не повреждая поверхность каналов и клапанов.',
        },
      },
    ],
    relatedSlugs: ['variklio-remontas', 'kompiuterine-diagnostika', 'technine-prieziura'],
  },
  {
    id: 'maintenance',
    slug: 'technine-prieziura',
    number: '10',
    category: 'maintenance',
    featuredSpan: 'standard',
    schematic: 'maintenance',
    imageAlt: {
      lt: 'Reguliarios techninės priežiūros ir patikros schema',
      ru: 'Схема планового технического обслуживания',
    },
    title: {
      lt: 'Techninė priežiūra',
      ru: 'Техническое обслуживание',
    },
    shortDescription: {
      lt: 'Reguliari automobilio priežiūra, alyvos ir filtrų keitimas bei techninės būklės patikra.',
      ru: 'Регулярное обслуживание автомобиля, замена масла и фильтров, проверка технического состояния.',
    },
    fullDescription: {
      lt: [
        'Reguliari ir tiksli techninė priežiūra padeda išvengti brangių gedimų bei išlaikyti BMW ar MINI automobilio patikimumą kasdienėse kelionėse.',
        'Atliekame variklio alyvos ir visų filtrų keitimą, techninių skysčių patikrą, serviso intervalų atstatymą bei prevencinę pagrindinių mazgų apžiūrą.',
      ],
      ru: [
        'Регулярное и грамотное техническое обслуживание помогает предотвратить дорогостоящие поломки и сохранить надежность вашего BMW или MINI.',
        'Выполняем замену моторного масла и всех фильтров, проверку технических жидкостей, сброс сервисных интервалов и профилактический осмотр ключевых узлов.',
      ],
    },
    symptoms: [
      { lt: 'Artėjantis serviso intervalas arba prietaisų skydelio priminimas', ru: 'Приближение сервисного интервала или уведомление на панели' },
      { lt: 'Pasiruošimas šaltajam ar šiltajam sezonui', ru: 'Подготовка автомобиля к зимнему или летнему сезону' },
      { lt: 'Noras įvertinti automobilio techninę būklę prieš kelionę', ru: 'Желание проверить состояние автомобиля перед поездкой' },
    ],
    process: [
      {
        title: { lt: 'Reglamento patikra', ru: 'Проверка регламента' },
        description: { lt: 'Įvertiname konkretaus modelio priežiūros poreikius pagal ridą ir istoriją.', ru: 'Определяем перечень работ согласно модели и регламенту.' },
      },
      {
        title: { lt: 'Alyvos ir filtrų keitimas', ru: 'Замена масла и фильтров' },
        description: { lt: 'Naudojame BMW ir MINI specifikacijas atitinkančius skysčius bei filtrus.', ru: 'Используем жидкости и фильтры, соответствующие спецификациям BMW и MINI.' },
      },
      {
        title: { lt: 'Būklės patikra', ru: 'Общий осмотр' },
        description: { lt: 'Patikriname važiuoklę, stabdžius, sandarumą ir skysčių lygius.', ru: 'Осматриваем ходовую часть, тормоза, герметичность и уровни жидкостей.' },
      },
      {
        title: { lt: 'Intervalų atstatymas', ru: 'Сброс интервалов' },
        description: { lt: 'Atstatome serviso indikatorius ir pateikiame rekomendacijas ateičiai.', ru: 'Сбрасываем сервисные индикаторы и даем рекомендации.' },
      },
    ],
    faqs: [
      {
        question: { lt: 'Ar naudojate specifikacijas atitinkančią alyvą?', ru: 'Используете ли вы масла, соответствующие спецификациям?' },
        answer: {
          lt: 'Taip, parenkame variklio alyvą ir filtrus pagal konkretaus BMW ar MINI modelio gamintojo reikalavimus.',
          ru: 'Да, мы подбираем моторное масло и фильтры строго по требованиям производителя для конкретной модели BMW или MINI.',
        },
      },
    ],
    relatedSlugs: ['kompiuterine-diagnostika', 'stabdziu-sistemos-remontas', 'vaziuokles-remontas'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    image: MEDIA_ASSETS.heroWorkshop,
    category: 'vehicles',
    aspect: 'wide',
    isIllustrative: true,
    title: {
      lt: 'BMW kupė dirbtuvių aplinkoje',
      ru: 'Купе BMW в студийном боксе',
    },
    caption: {
      lt: 'Iliustracinė nuotrauka · Šiuolaikinės specializuoto serviso atmosferos vizualizacija',
      ru: 'Иллюстративное фото · Визуализация атмосферы современного профильного сервиса',
    },
  },
  {
    id: 'gal-2',
    image: MEDIA_ASSETS.aboutMechanic,
    category: 'engine',
    aspect: 'standard',
    isIllustrative: true,
    title: {
      lt: 'Variklio skyriaus patikra',
      ru: 'Осмотр моторного отсека',
    },
    caption: {
      lt: 'Iliustracinė nuotrauka · Kruopšti mechaninė ir elektroninė patikra',
      ru: 'Иллюстративное фото · Тщательная механическая и электронная проверка',
    },
  },
  {
    id: 'gal-3',
    image: MEDIA_ASSETS.diagnosticsEcu,
    category: 'diagnostics',
    aspect: 'standard',
    isIllustrative: true,
    title: {
      lt: 'Kompiuterinė diagnostika',
      ru: 'Компьютерная диагностика',
    },
    caption: {
      lt: 'Iliustracinė nuotrauka · Elektroninių sistemų ir valdymo blokų analizė',
      ru: 'Иллюстративное фото · Анализ электронных систем и блоков управления',
    },
  },
  {
    id: 'gal-4',
    image: MEDIA_ASSETS.enginePrecision,
    category: 'engine',
    aspect: 'standard',
    isIllustrative: true,
    title: {
      lt: 'Šešių cilindrų variklio agregatas',
      ru: 'Шестицилиндровый двигатель',
    },
    caption: {
      lt: 'Iliustracinė nuotrauka · Preciziški variklio remonto sprendimai',
      ru: 'Иллюстративное фото · Точные решения по ремонту двигателя',
    },
  },
  {
    id: 'gal-5',
    image: MEDIA_ASSETS.brakeChassis,
    category: 'details',
    aspect: 'standard',
    isIllustrative: true,
    title: {
      lt: 'Stabdžių sistema ir važiuoklė',
      ru: 'Тормозная система и шасси',
    },
    caption: {
      lt: 'Iliustracinė nuotrauka · Diskų, suportų ir pakabos mazgų priežiūra',
      ru: 'Иллюстративное фото · Обслуживание дисков, суппортов и узлов подвески',
    },
  },
  {
    id: 'gal-6',
    image: MEDIA_ASSETS.cinematicHeadlight,
    category: 'details',
    aspect: 'wide',
    isIllustrative: true,
    title: {
      lt: 'Priekinės optikos detalė',
      ru: 'Деталь передней оптики',
    },
    caption: {
      lt: 'Iliustracinė nuotrauka · Dėmesys kiekvienai automobilio detalei',
      ru: 'Иллюстративное фото · Внимание к каждой детали автомобиля',
    },
  },
];

export const GENERAL_FAQS: FaqItem[] = [
  {
    id: 'only-bmw-mini',
    category: 'general',
    question: {
      lt: 'Ar remontuojate tik BMW ir MINI automobilius?',
      ru: 'Вы ремонтируете только автомобили BMW и MINI?',
    },
    answer: {
      lt: 'Taip, „Autvadita“ yra nepriklausomas specializuotas BMW ir MINI servisas. Tokia kryptis leidžia sutelkti technines žinias, įrangą ir patirtį būtent šių markių automobiliams.',
      ru: 'Да, «Autvadita» — независимый специализированный сервис BMW и MINI. Узкая специализация позволяет сосредоточить знания и оборудование именно на этих марках.',
    },
  },
  {
    id: 'how-to-book',
    category: 'booking',
    question: {
      lt: 'Kaip užsiregistruoti automobilio remontui?',
      ru: 'Как записаться на ремонт автомобиля?',
    },
    answer: {
      lt: 'Užsiregistruoti galite telefonu +370 686 95 047 darbo valandomis arba pateikę registracijos užklausą internetu šioje svetainėje. Gavę užklausą susisieksime ir suderinsime tikslų vizito laiką.',
      ru: 'Записаться можно по телефону +370 686 95 047 в рабочее время или оставив заявку онлайн на сайте. После получения заявки мы свяжемся с вами для подтверждения точного времени визита.',
    },
  },
  {
    id: 'diagnostics-cost',
    category: 'services',
    question: {
      lt: 'Kiek kainuoja automobilio diagnostika?',
      ru: 'Сколько стоит диагностика автомобиля?',
    },
    answer: {
      lt: 'Diagnostikos kaina priklauso nuo automobilio modelio ir tikrinamų sistemų apimties. Tikslią kainą pasakome susisiekus telefonu arba prieš pradedant darbus servise.',
      ru: 'Стоимость диагностики зависит от модели автомобиля и объема проверяемых систем. Точную сумму мы озвучиваем по телефону или перед началом работ.',
    },
  },
  {
    id: 'warranty',
    category: 'general',
    question: {
      lt: 'Ar suteikiate garantiją atliktiems darbams?',
      ru: 'Предоставляете ли вы гарантию на выполненные работы?',
    },
    answer: {
      lt: 'Taip, atliktiems remonto darbams suteikiama garantija. Konkrečios garantijos sąlygos aptariamos atsižvelgiant į atliktų darbų pobūdį ir panaudotas dalis.',
      ru: 'Да, на выполненные ремонтные работы предоставляется гарантия. Конкретные условия уточняются в зависимости от вида работ и установленных комплектующих.',
    },
  },
  {
    id: 'repair-duration',
    category: 'services',
    question: {
      lt: 'Kiek laiko trunka automobilio remontas?',
      ru: 'Сколько времени занимает ремонт автомобиля?',
    },
    answer: {
      lt: 'Darbų trukmė priklauso nuo gedimo sudėtingumo, diagnostikos rezultatų ir reikalingų atsarginių dalių prieinamumo. Orientacinį terminą visuomet aptariame suderindami darbus.',
      ru: 'Срок зависит от сложности неисправности, результатов диагностики и наличия запчастей. Ориентировочное время мы всегда согласовываем до начала ремонта.',
    },
  },
  {
    id: 'xdrive-transfer',
    category: 'services',
    question: {
      lt: 'Ar atliekate BMW xDrive paskirstymo dėžių remontą?',
      ru: 'Выполняете ли вы ремонт раздаточных коробок BMW xDrive?',
    },
    answer: {
      lt: 'Taip, atliekame specializuotą BMW xDrive paskirstymo dėžių diagnostiką, alyvos keitimą, adaptacijas ir remontą.',
      ru: 'Да, мы выполняем специализированную диагностику, замену масла, адаптацию и ремонт раздаточных коробок BMW xDrive.',
    },
  },
  {
    id: 'walk-in',
    category: 'booking',
    question: {
      lt: 'Ar galima atvykti be išankstinės registracijos?',
      ru: 'Можно ли приехать без предварительной записи?',
    },
    answer: {
      lt: 'Rekomenduojame iš anksto užsiregistruoti telefonu arba internetu, kad galėtume skirti tinkamą specialistą ir laiką jūsų automobiliui be laukimo.',
      ru: 'Рекомендуем предварительно записаться по телефону или онлайн, чтобы мы могли заранее выделить время и специалиста для вашего автомобиля.',
    },
  },
  {
    id: 'location',
    category: 'location',
    question: {
      lt: 'Kur yra įsikūręs jūsų autoservisas?',
      ru: 'Где находится ваш автосервис?',
    },
    answer: {
      lt: 'Esame įsikūrę Vilniuje, adresu Sietyno g. 8E, LT-04304, patogioje vietoje šalia vakarinio aplinkkelio.',
      ru: 'Мы находимся в Вильнюсе по адресу Sietyno g. 8E, LT-04304, рядом с западной объездной дорогой.',
    },
  },
];
