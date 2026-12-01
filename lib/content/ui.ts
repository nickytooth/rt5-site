import type { Locale } from "@/lib/i18n";

/**
 * UI copy dictionary. All visible chrome strings live here so both languages
 * stay in sync. Section-specific body content lives in `data.ts`.
 */
export type UI = (typeof dict)["bg"];

export const dict = {
  bg: {
    nav: {
      home: "Начало",
      about: "За клуба",
      members: "Членове",
      initiatives: "Инициативи",
      club41: "Клуб 41",
      events: "Събития",
      contact: "Контакт",
      join: "Стани член",
    },
    theme: { toggle: "Смени темата", light: "Светла", dark: "Тъмна" },
    lang: { label: "Език" },
    hero: {
      kicker: "Round Table 5 Варна",
      motto: "Adopt / Adapt / Improve",
      statement: "Приятелство, което оставя следа",
      titleLead: "Приятелство, което",
      titleAccent: "оставя следа",
      subtitle:
        "Клуб на амбициозни млади мъже във Варна, които градят приятелства и правят добро за града.",
      ctaPrimary: "Стани член",
      ctaSecondary: "Виж инициативите",
      established: "Основан 2013 · Чартиран 2014",
    },
    about: {
      kicker: "За клуба",
      title: "Добре дошли в Round Table 5 Варна",
      body:
        "Ние сме част от един от най-старите клубове в света. Тук се събират амбициозни млади мъже, за да градят приятелство и да оказват положително обществено въздействие. Споделяме едни и същи идеи и визия и посрещаме съмишлениците.",
    },
    aboutPage: {
      title: "Кои сме ние",
      lead:
        "Round Table 5 Варна е клуб на амбициозни млади мъже в морската столица — самостоятелна маса в международното приятелско движение Round Table.",
      body:
        "Тук градим приятелства за цял живот, включваме се в инициативи в полза на Варна и растем лично сред съмишленици на близка възраст. Членството става с покана от настоящ член.",
      imageAlt: "Членовете на RT5 Варна на обща снимка",
      historyKicker: "История",
      principlesKicker: "Принципи",
      principlesTitle: "Нашите принципи",
      principlesLead:
        "Тези три думи стоят зад всичко, което правим — от редовните ни срещи до годишните каузи. Градим приятелства, които траят цял живот, включваме се активно в живота на Варна и си помагаме взаимно да растем като личности.",
      whatWeDo: {
        kicker: "Какво правим",
        title: "Каузи, които продължават",
        body:
          "Всяка година подкрепяме конкретни каузи във Варна — от стипендията „Георги Пейчинов“, през Коледния конвой с подаръци, до благотворителния Коледен бал. Разгледай ги по години в инициативите ни или виж какво предстои в събитията.",
        imageAlt: "Членове на RT5 Варна на Коледния конвой с подаръци",
      },
      cta: {
        lead: "Опознай хората зад RT5 Варна или ни пиши направо.",
        primary: "Свържи се с нас",
      },
      chronicleTitle: "Хроника на RT5 Варна",
    },
    homeStats: {
      members: "активни членове",
      years: "години история",
      causes: "годишни каузи",
      fund: "лв. награден фонд",
    },
    history: {
      title: "Историята на клуба",
      lead:
        "Историята на RT5 Варна започва с малък кръг от хора, обединени от идеята за общност от съмишленици — място за приятелство, споделени интереси и инициативи с обществена стойност. Първите срещи са неформални, а с времето около първоначалното ядро се присъединяват нови членове и започват да се изграждат собствените традиции на клуба.",
      paragraphs: [
        "Още от началото RT5 е повече от място за срещи и общи преживявания. По спомените на ранните членове клубът събира хора със сходно мислене, които могат да обединяват знанията, контактите и усилията си — както за приятелство, така и когато има възможност да направят нещо полезно заедно.",
        "Пътят не винаги е бил лесен. Клубът преминава през периоди с малко активни членове, организационни трудности и различни виждания за посоката му. Именно преодоляването на тези моменти изгражда устойчивото ядро на RT5 Варна. С годините клубът развива обществената си дейност, подкрепя различни каузи и създава международни контакти, приятелства и преживявания далеч извън Варна.",
      ],
      closing:
        "От първите срещи до днес RT5 Варна натрупва не само история, но и традиции, контакти и опит. Това наследство дава на всяко следващо поколение членове стабилна основа, върху която да продължи развитието на клуба.",
      slogan: "Тук няма непознати, само приятели, които още не сте срещнали.",
      milestones: "Ключови моменти",
    },
    rti: {
      kicker: "Round Table International",
      title: "Един свят. Една маса.",
      body:
        "Round Table International е световна общност от млади мъже, свързани от приятелство, личностно развитие и желание да оставят положителна следа.",
      detail:
        "Основана е в Норич, Англия, през 1927 г. от Луис Маркези. Девизът Adopt, Adapt, Improve тръгва от реч на принца на Уелс същата година — да приемем доказани методи, да ги приспособим към времето и да ги подобрим. Днес мрежата обединява над 2300 маси в повече от 65 държави.",
      practice:
        "Местните маси се срещат по два пъти месечно и организират собствени инициативи в помощ на своя град. Членовете растат сред съмишленици на възраст между 18 и 40 години, а след това продължават пътя си в Клуб 41.",
      imageAlt: "Членове на Round Table на приятелска среща на открито",
      facts: [
        { label: "Норич", value: "1927" },
        { label: "Маси", value: "2 300+" },
        { label: "Държави", value: "65+" },
      ],
      closing: "RT5 Варна, петата маса в България, е част от тази мрежа от 2014 г.",
      closingLink: "Историята на RT5 Варна",
      principlesTitle: "Три принципа",
      stats: { members: "членове по света", continents: "континента", since: "в България от" },
    },
    membersHome: {
      title: "Бордът 2025",
      lead: "Хората, които водят клуба тази година.",
      seeAll: "Виж всички членове",
    },
    initiativesHome: {
      title: "Нашите инициативи",
      lead: "Каузи, които подкрепяме година след година.",
      learnMore: "Научи повече",
    },
    club41: {
      title: "Клуб 41 Варна",
      body:
        "Когато тейблър навърши 40, приятелството не спира. Клуб 41 събира бившите членове на RT5, за да продължат каузата и връзките си.",
      link: "За Клуб 41",
    },
    club41Page: {
      intro: {
        title: "Кръгът на бившите тейблъри",
        lead:
          "Клуб 41 Варна обединява бивши членове на Раунд Тейбъл. Четирима Old Tablers от Раунд Тейбъл 5 Варна създават клуба, за да запазят приятелствата си и да продължат да подкрепят инициативите на варненските тейблъри.",
        body:
          "Членството в Round Table е за мъже на възраст между 18 и 40 години. Оттам нататък приятелството не спира — тейблърите се присъединяват към Клуб 41, кръга на бившите членове (Old Tablers), за да запазят връзките си и да продължат да подкрепят каузите на клуба.",
        imageAlt: "Членове на Клуб 41 и Round Table на обща снимка пред крепостна стена",
      },
      history: {
        kicker: "История",
        title: "Чартиран на нашата 10-годишнина",
        paragraphs: [
          "През пролетта на 2023 г. четиримата започват да се срещат редовно. На 23 юли 2023 г. подписват учредителния протокол във Варна и си поставят за цел клубът да бъде чартиран на десетгодишнината на Раунд Тейбъл 5 Варна.",
          "Чартирането се състои на 19 октомври 2024 г. в хотел Astor Garden по време на честванията за юбилея. На 2 август 2025 г. на Арапя клубът приема Емилиан Диков, първия нов член след четиримата учредители.",
        ],
        foundersTitle: "Учредители и състав при чартирането",
      },
      today: {
        title: "Клубът днес",
        lead: "Към ноември 2026 г. клубът има шестима членове и един кандидат-член.",
      },
      life: {
        title: "Клубен живот",
        items: [
          {
            title: "Приятелство след Раунд Тейбъл",
            body:
              "Клубът поддържа връзките между бившите тейблъри и насърчава активното им участие в общността. Официалните срещи се провеждат в последния четвъртък на всеки месец.",
          },
          {
            title: "Подкрепа за Раунд Тейбъл",
            body:
              "Членовете споделят опита си и са на разположение за съвет. Клуб 41 Варна ежегодно подкрепя стипендията „Георги Пейчинов“ и благотворителната коледна гала на Раунд Тейбъл 5 Варна.",
          },
          {
            title: "Международни връзки",
            body:
              "Клуб 41 Варна е част от Клуб 41 България и Club 41 International. Клубовете кръстници от Форли и Ричоне подаряват клубното знаме, а президентският медал е подарък от Клуб 41 Букурещ.",
          },
        ],
      },
    },
    contact: {
      title: "Искаш да си част от RT5?",
      lead:
        "Пиши ни. Членството става с покана от настоящ член, но всичко започва с едно съобщение.",
      name: "Име",
      email: "Имейл",
      interest: "Интересувам се от",
      interestOptions: { join: "Членство", collab: "Партньорство", other: "Друго" },
      message: "Съобщение",
      submit: "Изпрати",
      sending: "Изпращане…",
      success: "Благодарим! Ще се свържем с теб скоро.",
      error: "Нещо се обърка. Пиши ни на hello@rt5varna.com.",
      required: "Това поле е задължително.",
      invalidEmail: "Въведи валиден имейл.",
    },
    members: {
      title: "Членове",
      lead: "Хората зад Round Table 5 Варна.",
      founders: "Основатели",
      board: "Борд 2026",
      active: "Активни членове",
      old: "Old Tablers · Клуб 41",
      founding: "Основател",
      rip: "В памет",
      since: "от",
      profession: "Професия",
      boardHistory: "Позиции в клуба",
      memory: "Най-ярък спомен с RT5",
      backToAll: "Всички членове",
      viewProfile: "Виж профила",
      cta: {
        lead: "Членството става с покана от настоящ член — пиши ни, ако искаш да научиш повече.",
      },
    },
    initiatives: {
      title: "Инициативи",
      lead: "Дългосрочните каузи на клуба, разказани по години.",
      byYear: "По години",
      backToAll: "Всички инициативи",
      gallery: "Галерия",
    },
    events: {
      title: "Събития",
      lead: "Какво предстои и какво се случи.",
      upcoming: "Предстоящи",
      past: "Отминали",
      none: "Скоро обявяваме новите дати.",
    },
    footer: {
      tagline: "Приятелство и добри дела във Варна от 2014 г.",
      explore: "Разгледай",
      connect: "Свържи се",
      network: "Мрежата",
      rights: "Всички права запазени.",
      builtWith: "Round Table 5 Варна",
    },
    common: { backHome: "Към началото", menu: "Меню", close: "Затвори" },
  },

  en: {
    nav: {
      home: "Home",
      about: "About",
      members: "Members",
      initiatives: "Initiatives",
      club41: "Club 41",
      events: "Events",
      contact: "Contact",
      join: "Join us",
    },
    theme: { toggle: "Switch theme", light: "Light", dark: "Dark" },
    lang: { label: "Language" },
    hero: {
      kicker: "Round Table 5 Varna",
      motto: "Adopt / Adapt / Improve",
      statement: "Fellowship that leaves a mark",
      titleLead: "Fellowship that",
      titleAccent: "leaves a mark",
      subtitle:
        "A club of ambitious young men in Varna, building friendships and doing good for the city.",
      ctaPrimary: "Join us",
      ctaSecondary: "See our work",
      established: "Founded 2013 · Chartered 2014",
    },
    about: {
      kicker: "About",
      title: "Welcome to Round Table 5 Varna",
      body:
        "We are part of one of the oldest Clubs worldwide. Here meet ambitious young men to build fellowship and to make a positive social impact. We share the same ideas and vision and welcome the like-minded.",
    },
    aboutPage: {
      title: "Who we are",
      lead:
        "Round Table 5 Varna is a club of ambitious young men in Bulgaria's summer capital — an independent table within the international fellowship movement Round Table.",
      body:
        "Here we build friendships for life, take part in initiatives that benefit Varna, and grow personally alongside like-minded peers. Membership comes by invitation from a current member.",
      imageAlt: "The members of RT5 Varna in a group photo",
      historyKicker: "History",
      principlesKicker: "Principles",
      principlesTitle: "Our principles",
      principlesLead:
        "These three words sit behind everything we do — from our regular meetings to our annual causes. We build friendships that last a lifetime, take an active part in life in Varna, and help one another grow as individuals.",
      whatWeDo: {
        kicker: "What we do",
        title: "Causes that carry on",
        body:
          "Every year we support concrete causes across Varna — from the Georgi Peychinov Scholarship, through the Christmas Presents Convoy, to the Charity Christmas Ball. Browse them year by year on our Initiatives page, or see what's coming up on Events.",
        imageAlt: "RT5 Varna members at the Christmas Presents Convoy",
      },
      cta: {
        lead: "Meet the people behind RT5 Varna, or write to us directly.",
        primary: "Contact us",
      },
      chronicleTitle: "RT5 Varna chronicle",
    },
    homeStats: {
      members: "active members",
      years: "years of history",
      causes: "annual causes",
      fund: "BGN prize fund",
    },
    history: {
      title: "How the club began",
      lead:
        "The story of RT5 Varna begins with a small circle of people united by the idea of a community of like-minded people — a place for friendship, shared interests and initiatives of real value to society. The first meetings were informal; over time new members joined the original core and the club's own traditions began to take shape.",
      paragraphs: [
        "From the very beginning, RT5 has been more than a place to meet and share experiences. As early members recall, the club brings together like-minded people who can pool their knowledge, contacts and efforts — for friendship, and whenever there is a chance to do something useful together.",
        "The road has not always been easy. The club has been through periods with few active members, organisational difficulties and differing views on its direction. Overcoming those moments is exactly what forged the stable core of RT5 Varna. Over the years the club has developed its community work, supported a range of causes and built international contacts, friendships and experiences far beyond Varna.",
      ],
      closing:
        "From the first meetings to today, RT5 Varna has built up not only a history but also traditions, contacts and experience. This legacy gives each new generation of members a stable foundation on which to continue the club's development.",
      slogan: "No strangers here, only friends you haven't met yet.",
      milestones: "Key moments",
    },
    rti: {
      kicker: "Round Table International",
      title: "One world. One table.",
      body:
        "Round Table International is a worldwide community of young men united by fellowship, personal growth and a desire to make a positive difference.",
      detail:
        "Founded in Norwich, England, in 1927 by Louis Marchesi, its motto — Adopt, Adapt, Improve — comes from a speech given that year by the Prince of Wales: take on proven methods, adapt them to the times, and improve them. Today the network spans more than 2,300 tables in over 65 countries.",
      practice:
        "Local tables meet twice a month and run their own initiatives to support their communities. Members grow alongside like-minded men aged 18 to 40, then carry the journey forward in Club 41.",
      imageAlt: "Round Table members enjoying an outdoor fellowship gathering",
      facts: [
        { label: "Norwich", value: "1927" },
        { label: "Tables", value: "2,300+" },
        { label: "Countries", value: "65+" },
      ],
      closing: "RT5 Varna, the fifth table in Bulgaria, has been part of this network since 2014.",
      closingLink: "The story of RT5 Varna",
      principlesTitle: "Three principles",
      stats: {
        members: "members worldwide",
        continents: "continents",
        since: "in Bulgaria since",
      },
    },
    membersHome: {
      title: "The 2025 Board",
      lead: "The people leading the club this year.",
      seeAll: "See all members",
    },
    initiativesHome: {
      title: "What we do",
      lead: "Causes we support, year after year.",
      learnMore: "Learn more",
    },
    club41: {
      title: "Club 41 Varna",
      body:
        "When a Tabler turns 40, the friendship does not end. Club 41 gathers RT5 alumni to carry the cause and the bonds forward.",
      link: "About Club 41",
    },
    club41Page: {
      intro: {
        title: "The circle of Old Tablers",
        lead:
          "Club 41 Varna brings together former members of Round Table. Four Old Tablers from Round Table 5 Varna founded the club to keep their friendships alive and to go on supporting the initiatives of Varna's Tablers.",
        body:
          "Round Table membership runs from age 18 to 40. From there, the friendship doesn't stop — Tablers join Club 41, the circle of Old Tablers, keeping their bonds alive and continuing to support the club's causes.",
        imageAlt: "Members of Club 41 and Round Table in a group photo in front of a fortress wall",
      },
      history: {
        kicker: "History",
        title: "Chartered on our 10th anniversary",
        paragraphs: [
          "In the spring of 2023 the four began meeting regularly. On 23 July 2023 they signed the founding protocol in Varna and set themselves the goal of having the club chartered on the tenth anniversary of Round Table 5 Varna.",
          "The charter took place on 19 October 2024 at the Astor Garden Hotel, during the anniversary celebrations. On 2 August 2025, at Arapya, the club welcomed Emilian Dikov, the first new member after the four founders.",
        ],
        foundersTitle: "Founders and officers at the charter",
      },
      today: {
        title: "The club today",
        lead: "As of November 2026 the club has six members and one prospective member.",
      },
      life: {
        title: "Club life",
        items: [
          {
            title: "Friendship after Round Table",
            body:
              "The club keeps the bonds between former Tablers alive and encourages them to stay active in the community. Official meetings are held on the last Thursday of every month.",
          },
          {
            title: "Support for Round Table",
            body:
              "Members share their experience and are on hand for advice. Every year Club 41 Varna supports the Georgi Peychinov Scholarship and Round Table 5 Varna's charity Christmas gala.",
          },
          {
            title: "International ties",
            body:
              "Club 41 Varna is part of Club 41 Bulgaria and Club 41 International. Its godparent clubs from Forlì and Riccione presented the club flag, and the president's medal is a gift from Club 41 Bucharest.",
          },
        ],
      },
    },
    contact: {
      title: "Want to be part of RT5?",
      lead:
        "Write to us. Membership comes by invitation from a current member, but it all starts with one message.",
      name: "Name",
      email: "Email",
      interest: "I'm interested in",
      interestOptions: { join: "Membership", collab: "Partnership", other: "Other" },
      message: "Message",
      submit: "Send",
      sending: "Sending…",
      success: "Thank you! We'll get back to you soon.",
      error: "Something went wrong. Email us at hello@rt5varna.com.",
      required: "This field is required.",
      invalidEmail: "Enter a valid email.",
    },
    members: {
      title: "Members",
      lead: "The people behind Round Table 5 Varna.",
      founders: "Founding members",
      board: "2026 Board",
      active: "Active members",
      old: "Old Tablers · Club 41",
      founding: "Founding member",
      rip: "In memory",
      since: "since",
      profession: "Profession",
      boardHistory: "Club positions",
      memory: "A standout RT5 memory",
      backToAll: "All members",
      viewProfile: "View profile",
      cta: {
        lead: "Membership comes by invitation from a current member — write to us to learn more.",
      },
    },
    initiatives: {
      title: "Initiatives",
      lead: "The club's long-running causes, told year by year.",
      byYear: "By year",
      backToAll: "All initiatives",
      gallery: "Gallery",
    },
    events: {
      title: "Events",
      lead: "What is coming up and what has happened.",
      upcoming: "Upcoming",
      past: "Past",
      none: "New dates coming soon.",
    },
    footer: {
      tagline: "Fellowship and good deeds in Varna since 2014.",
      explore: "Explore",
      connect: "Connect",
      network: "The network",
      rights: "All rights reserved.",
      builtWith: "Round Table 5 Varna",
    },
    common: { backHome: "Back home", menu: "Menu", close: "Close" },
  },
} satisfies Record<Locale, unknown>;

export function getUI(locale: Locale): UI {
  return dict[locale] as UI;
}
