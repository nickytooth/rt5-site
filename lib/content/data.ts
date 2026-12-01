import type { Localized } from "@/lib/i18n";

/**
 * Structured club content.
 *
 * Member profiles come from the club's own questionnaire. Set `photo` to a
 * path under /public (e.g. "/members/ivan.jpg"); when null, a branded monogram
 * is shown. A member gets a profile page once any profile field is filled in.
 */

export type BoardPosition = { role: Localized; years?: string };

export type Person = {
  name: string;
  /** URL segment of the profile page: /members/<slug>/ */
  slug: string;
  role?: Localized;
  photo?: string | null;
  founding?: boolean;
  rip?: boolean;
  tags?: string[];
  nickname?: string;
  /** Year the member joined the club. */
  joined?: string;
  profession?: Localized;
  boardPositions?: BoardPosition[];
  /** "A standout RT5 memory", in the member's own words. */
  memory?: Localized;
};

/** Whether a member has enough content for a profile page of their own. */
export function hasProfile(person: Person): boolean {
  return Boolean(
    person.nickname ||
      person.profession ||
      person.memory ||
      person.boardPositions?.length,
  );
}

// Founders first (they lead the roster regardless of current status).
export const foundingMembers: Person[] = [
  {
    name: "Емил Лазаров",
    slug: "emil-lazarov",
    photo: "/members/emil-lazarov.jpg",
    founding: true,
    tags: ["Founding Member", "Old Tabler", "Club 41"],
    nickname: "Дъртия. Философа. Фитнес гуруто.",
    joined: "2014",
    profession: { bg: "Инвеститор", en: "Investor" },
    boardPositions: [
      { role: { bg: "Президент", en: "President" } },
      { role: { bg: "Секретар", en: "Secretary" } },
    ],
    memory: {
      bg: "Колко горди бяхме с Венков и Жорката, когато чартирахме клуба — когато Василев го създаде, по-точно. :)",
      en: "How proud Venkov, Zhorkata, and I were when we chartered the club — or rather, when Vasilev created it, to be precise. :)",
    },
  },
  {
    name: "Димитър Венков",
    slug: "dimitar-venkov",
    photo: "/members/dimitar-venkov.jpg",
    founding: true,
    tags: ["Founding Member", "Old Tabler", "Club 41"],
    nickname: "Венков",
    joined: "2014",
    profession: { bg: "Айляк", en: "Man of leisure" },
    boardPositions: [
      { role: { bg: "Касиер — около 3–4 години", en: "Treasurer — around 3–4 years" } },
      { role: { bg: "Президент на RT5", en: "President of RT5" }, years: "2018" },
      { role: { bg: "Президент на RT5", en: "President of RT5" }, years: "2024" },
      { role: { bg: "Национален президент", en: "National President" }, years: "2021–2022" },
    ],
    memory: {
      bg: "Много са — всички пътувания, всеки един Коледен бал и всяко раздаване на подаръци, всяка стипендия!",
      en: "There are many — every trip, every single Christmas Ball, every gift handout, every scholarship!",
    },
  },
  {
    name: "Георги Пейчинов",
    slug: "georgi-peychinov",
    photo: "/members/georgi-peychinov.jpg",
    founding: true,
    rip: true,
    tags: ["Founding Member", "RIP"],
  },
];

// 2026 board.
export const board: Person[] = [
  {
    name: "Добрин Добрев",
    slug: "dobrin-dobrev",
    role: { bg: "Президент", en: "President" },
    photo: "/members/dobrin-dobrev.jpg",
    nickname: "Маркуча",
    joined: "2023",
    profession: { bg: "Търговец", en: "Merchant" },
    boardPositions: [
      { role: { bg: "Секретар", en: "Secretary" } },
      { role: { bg: "Президент", en: "President" } },
    ],
    memory: {
      bg: "Най-яркият ми спомен с RT5 не е конкретно пътуване, парти или кауза, а усещането, че всяко наше пътуване е различно, заредено със собствен емоционален заряд и оставя след себе си истории и изживявания, които се помнят дълго.",
      en: "My brightest memory with RT5 isn't a specific trip, party, or cause, but the feeling that every one of our trips is different, charged with its own emotional energy, and leaves behind stories and experiences that are remembered for a long time.",
    },
  },
  {
    name: "Димитър Василев",
    slug: "dimitar-vasilev",
    role: { bg: "Секретар", en: "Secretary" },
    photo: "/members/dimitar-vasilev.jpg",
    nickname: "Шматката",
    joined: "2025",
    profession: {
      bg: "Софтуерен инженер / дентален лекар в обучение",
      en: "Software engineer / dentist-in-training",
    },
    boardPositions: [
      { role: { bg: "Секретар", en: "Secretary" }, years: "2026" },
    ],
    memory: {
      bg: "Кратко, точно и ясно — 2025, Лондон, Багател. Присъствалите знаят.",
      en: "Short, precise, and clear — 2025, London, Bagatelle. Those who were there know.",
    },
  },
  {
    name: "Алекс Пейчев",
    slug: "alex-peychev",
    role: { bg: "IRO", en: "IRO" },
    photo: "/members/alex-peychev.jpg",
    nickname: "Златното момче",
    joined: "2021",
    profession: { bg: "Бижутер", en: "Jeweler" },
    boardPositions: [
      { role: { bg: "Клубен касиер", en: "Club Treasurer" }, years: "2023" },
      { role: { bg: "IRO", en: "IRO" }, years: "2025–2027" },
    ],
    memory: {
      bg: "Световната среща в Маастрихт, Холандия — 2024 г.",
      en: "The world meeting in Maastricht, Netherlands — 2024.",
    },
  },
  {
    name: "Георги Андреев",
    slug: "georgi-andreev",
    role: { bg: "Касиер", en: "Treasurer" },
    photo: null,
    nickname: "Главата",
    joined: "2025",
    profession: { bg: "Митнически складове", en: "Customs warehouses" },
    boardPositions: [
      { role: { bg: "Касиер", en: "Treasurer" }, years: "2026" },
    ],
    memory: {
      bg: "Всички спомени са ярки.",
      en: "All the memories are bright.",
    },
  },
];

// Active members, alphabetical (Bulgarian).
export const members: Person[] = [
  {
    name: "Алекс Илиев",
    slug: "alex-iliev",
    photo: null,
  },
  {
    name: "Антони Гунчев",
    slug: "antoni-gunchev",
    photo: null,
  },
  {
    name: "Георги Райнов",
    slug: "georgi-raynov",
    photo: null,
  },
  {
    name: "Данаил Събев",
    slug: "danail-sabev",
    photo: null,
    nickname: "Младия милионер",
    joined: "2026",
    profession: { bg: "Маркетинг", en: "Marketing" },
    memory: {
      bg: "Коледен бал.",
      en: "The Christmas Ball.",
    },
  },
  {
    name: "Джунейт Вахид",
    slug: "juneyt-vahid",
    photo: "/members/juneyt-vahid.jpg",
    nickname: "Джуни",
    joined: "2022",
    profession: { bg: "Финанси", en: "Finance" },
    boardPositions: [
      { role: { bg: "Президент", en: "President" }, years: "2025" },
      { role: { bg: "Касиер", en: "Treasurer" }, years: "2023" },
      { role: { bg: "Касиер", en: "Treasurer" }, years: "2024" },
      { role: { bg: "Национален касиер", en: "National Treasurer" }, years: "2024" },
      { role: { bg: "Национален касиер", en: "National Treasurer" }, years: "2025" },
    ],
    memory: {
      bg: "Много са, но първата ми среща на Bring a Friend остава най-запомняща се. Повече детайли — на лично. 🙂",
      en: "There are many, but my first Bring a Friend meeting remains the most memorable. More details in person. 🙂",
    },
  },
  {
    name: "Ивелин Христов",
    slug: "ivelin-hristov",
    photo: "/members/ivelin-hristov.jpg",
    nickname: "Секси бой",
    joined: "2018",
    profession: { bg: "Предприемач", en: "Entrepreneur" },
    boardPositions: [
      { role: { bg: "Национален президент", en: "National President" } },
      {
        role: {
          bg: "IRO — най-дълго останалият на поста в RT Bulgaria",
          en: "IRO — the longest-serving IRO in RT Bulgaria",
        },
      },
    ],
    memory: {
      bg: "Инсбрук.",
      en: "Innsbruck.",
    },
  },
  {
    name: "Красен Попов",
    slug: "krasen-popov",
    photo: "/members/krasen-popov.jpg",
    nickname: "Kris",
    joined: "2020",
    profession: { bg: "Международни човешки ресурси", en: "International HR" },
    boardPositions: [
      { role: { bg: "Секретар", en: "Secretary" } },
      { role: { bg: "IRO", en: "IRO" } },
    ],
    memory: {
      bg: "Мароко.",
      en: "Morocco.",
    },
  },
  {
    name: "Михаил Желязков",
    slug: "mihail-zhelyazkov",
    photo: "/members/mihail-zhelyazkov.jpg",
    joined: "2021",
    profession: { bg: "Дограма / строителство", en: "Windows & doors / construction" },
    boardPositions: [
      { role: { bg: "Клубен секретар", en: "Club Secretary" }, years: "2023" },
    ],
    memory: {
      bg: "Много са, няма да ми стигне полето.",
      en: "There are many, this space wouldn't be enough.",
    },
  },
  {
    name: "Николай Георгиев",
    slug: "nikolay-georgiev",
    photo: "/members/nikolay-georgiev.jpg",
    nickname: "Доктора",
    joined: "2024",
    profession: { bg: "Лекар", en: "Doctor" },
    memory: {
      bg: "Най-яркият ми спомен е първата кауза, в която участвахме заедно — усещането, че с общи усилия реално променяме нечий живот, остава за цял живот.",
      en: "My brightest memory is the first cause we took part in together — the feeling that, working together, we genuinely changed someone's life, stays with you for life.",
    },
  },
  {
    name: "Николай Димитров",
    slug: "nikolay-dimitrov",
    photo: "/members/nikolay-dimitrov.jpg",
    nickname: "Зъба",
    joined: "2024",
    profession: { bg: "Предприемач", en: "Entrepreneur" },
    memory: {
      bg: "Приемането ми — доколкото го помня.",
      en: "My induction — as far as I can remember it.",
    },
  },
  {
    name: "Христиан Каназирев",
    slug: "hristian-kanazirev",
    photo: "/members/hristian-kanazirev.jpg",
    nickname: "Тито",
    joined: "2025",
    profession: { bg: "Дентален лекар", en: "Dentist" },
    memory: {
      bg: "Връчването на стипендиите „Г. Пейчинов“ през 2025 г. в Казанлък.",
      en: "Presenting the „G. Peychinov“ scholarships in 2025, in Kazanlak.",
    },
  },
];

// Old Tablers, alphabetical (Bulgarian). Who sits in Club 41 Varna is `club41Roster`.
export const oldTablers: Person[] = [
  {
    name: "Емилиан Диков",
    slug: "emilian-dikov",
    photo: "/members/emilian-dikov.jpg",
    tags: ["Old Tabler", "Club 41"],
  },
  {
    name: "Иван Куртлаков",
    slug: "ivan-kurtlakov",
    photo: "/members/ivan-kurtlakov.jpg",
    tags: ["Old Tabler"],
    nickname: "ПОРНОТО",
    joined: "2023",
    profession: { bg: "Маркетинг", en: "Marketing" },
    memory: {
      bg: "Раздаването на коледните подаръци.",
      en: "Handing out the Christmas presents.",
    },
  },
  {
    name: "Искрен Георгиев",
    slug: "iskren-georgiev",
    photo: "/members/iskren-georgiev.jpg",
    tags: ["Old Tabler", "Club 41"],
    joined: "2014",
    profession: { bg: "Търговски предприемач и инвеститор", en: "Trade entrepreneur and investor" },
    boardPositions: [
      { role: { bg: "Клубен секретар", en: "Club Secretary" } },
      { role: { bg: "Клубен касиер", en: "Club Treasurer" } },
      { role: { bg: "Клубен президент", en: "Club President" } },
      { role: { bg: "Национален секретар", en: "National Secretary" } },
    ],
    memory: {
      bg: "Световната среща в Непал през 2016 г. Събирането на средства и закупуването на висококачествен кувьоз за отделението по неонатология в АГ болница — Варна.",
      en: "The world meeting in Nepal in 2016. Raising funds and buying a high-quality incubator for the neonatology ward at the Varna Maternity Hospital.",
    },
  },
  {
    name: "Красимир Тодоров",
    slug: "krasimir-todorov",
    photo: "/members/krasimir-todorov.jpg",
    tags: ["Old Tabler", "Club 41"],
    nickname: "Краси",
    joined: "2014",
    profession: { bg: "Бизнес с електроуреди", en: "Household appliances business" },
    boardPositions: [
      { role: { bg: "Касиер", en: "Treasurer" } },
      { role: { bg: "Секретар", en: "Secretary" } },
      { role: { bg: "Президент", en: "President" } },
    ],
    memory: {
      bg: "RTI Romania — 2019.",
      en: "RTI Romania — 2019.",
    },
  },
  {
    name: "Николай Балачев",
    slug: "nikolay-balachev",
    photo: "/members/nikolay-balachev.jpg",
    tags: ["Old Tabler", "Club 41"],
    joined: "2021",
    profession: { bg: "Адвокат", en: "Lawyer" },
    boardPositions: [
      { role: { bg: "Секретар", en: "Secretary" }, years: "2022–2023" },
      { role: { bg: "Президент", en: "President" }, years: "2023–2024" },
    ],
    memory: {
      bg: "Много са, но може би първата ми международна среща — HYM в Маракеш.",
      en: "There are many, but perhaps my first international meeting — HYM in Marrakech.",
    },
  },
  {
    name: "Николай Михайлов",
    slug: "nikolay-mihaylov",
    photo: null,
    tags: ["Old Tabler"],
    nickname: "Банкета",
    joined: "2016",
    profession: { bg: "Едноличен собственик", en: "Sole proprietor" },
    boardPositions: [
      { role: { bg: "Президент", en: "President" } },
    ],
    memory: {
      bg: "Световна среща в Румъния, Виена, коледни подаръци, приемането ми в Buffalo Club и много други.",
      en: "The world meeting in Romania, Vienna, Christmas presents, my induction into the Buffalo Club, and many more.",
    },
  },
  {
    name: "Радослав Кичуков",
    slug: "radoslav-kichukov",
    photo: "/members/radoslav-kichukov.jpg",
    tags: ["Old Tabler", "Club 41"],
    nickname: "Мръсен топ",
    joined: "2024",
    profession: { bg: "Управител / строителна фирма", en: "Manager, construction company" },
    boardPositions: [
      { role: { bg: "IRO", en: "IRO" }, years: "2024/2025" },
      { role: { bg: "Касиер", en: "Treasurer" }, years: "2025" },
    ],
    memory: {
      bg: "Много ярки спомени имам — един от тях е приемът ми и тежките нокаути. Първото ни пътуване до Италия и Австрия, изпращането ни в 41, Лондон и клуб Bagatelle. :)",
      en: "I have many vivid memories — one of them is my induction and the tough knockouts. Our first trip to Italy and Austria, being sent off to Club 41, London, and Bagatelle club. :)",
    },
  },
];

// Full ordered roster for the home carousel.
export const allMembers: Person[] = [
  ...foundingMembers,
  ...board,
  ...members,
  ...oldTablers,
];

export type Principle = { letter: string; title: Localized; body: Localized };

export const principles: Principle[] = [
  {
    letter: "A",
    title: { bg: "Adopt", en: "Adopt" },
    body: {
      bg: "Приемаме нови идеи и хора с отворено сърце.",
      en: "We take on new ideas and people with an open heart.",
    },
  },
  {
    letter: "A",
    title: { bg: "Adapt", en: "Adapt" },
    body: {
      bg: "Приспособяваме ги към нашия град и нашето време.",
      en: "We adapt them to our city and our time.",
    },
  },
  {
    letter: "I",
    title: { bg: "Improve", en: "Improve" },
    body: {
      bg: "И ги подобряваме, за да оставим нещо по-добро след нас.",
      en: "And we improve them, to leave something better behind us.",
    },
  },
];

export type Stat = { value: string; label: Localized };

export const rtiStats: Stat[] = [
  { value: "30 000+", label: { bg: "членове по света", en: "members worldwide" } },
  { value: "5", label: { bg: "световни региона", en: "global regions" } },
  { value: "2014", label: { bg: "във Варна от", en: "in Varna since" } },
];

export type Milestone = { year: string; title: Localized };

// The short "key moments" list. The detailed year-by-year story is `chronicle`.
export const milestones: Milestone[] = [
  {
    year: "2013",
    title: {
      bg: "Четирима мъже от Варна започват да се събират с идеята за нова маса, напътствани от RT 3 Пловдив.",
      en: "Four men from Varna begin meeting with the idea for a new table, guided by RT 3 Plovdiv.",
    },
  },
  {
    year: "2014",
    title: {
      bg: "На 18 октомври клубът е официално чартиран като петата маса в България; кръстник е RT 6 Форли, Италия.",
      en: "On 18 October the club is officially chartered as the fifth table in Bulgaria, with RT 6 Forlì, Italy, as godparent.",
    },
  },
  {
    year: "2023",
    title: {
      bg: "RT5 Варна е домакин на Евромитинг 5 във Варна.",
      en: "RT5 Varna hosts Euromeeting 5 in Varna.",
    },
  },
  {
    year: "2024",
    title: {
      bg: "Юбилеен уикенд на 18–20 октомври за 10 години RT5 и чартиране на Клуб 41 Варна на 19 октомври.",
      en: "A 10th-anniversary weekend on 18–20 October, with Club 41 Varna chartered on 19 October.",
    },
  },
];

/** A seat in Club 41 Varna: a member (by `slug`) and what he does there. */
export type Club41Seat = { slug: string; role: Localized };

const club41Roles = {
  president: { bg: "Президент", en: "President" },
  secretary: { bg: "Секретар", en: "Secretary" },
  treasurer: { bg: "Касиер", en: "Treasurer" },
  member: { bg: "Член", en: "Member" },
  candidate: { bg: "Кандидат-член", en: "Prospective member" },
} satisfies Record<string, Localized>;

// The four founders, with the offices they held when the club was chartered.
export const club41Founders: Club41Seat[] = [
  { slug: "emil-lazarov", role: club41Roles.president },
  { slug: "iskren-georgiev", role: club41Roles.secretary },
  { slug: "krasimir-todorov", role: club41Roles.treasurer },
  { slug: "nikolay-balachev", role: club41Roles.member },
];

// Club 41 Varna as of November 2026: officers first, then members.
export const club41Roster: Club41Seat[] = [
  { slug: "iskren-georgiev", role: club41Roles.president },
  { slug: "krasimir-todorov", role: club41Roles.secretary },
  { slug: "nikolay-balachev", role: club41Roles.treasurer },
  { slug: "emilian-dikov", role: club41Roles.member },
  { slug: "dimitar-venkov", role: club41Roles.member },
  { slug: "emil-lazarov", role: club41Roles.member },
  { slug: "nikolay-mihaylov", role: club41Roles.candidate },
];

/** The member behind a slug. Fails the build if the slug is misspelled. */
export function memberBySlug(slug: string): Person {
  const person = allMembers.find((p) => p.slug === slug);
  if (!person) throw new Error(`No member with slug "${slug}"`);
  return person;
}

export type ChronicleEntry = { year: string; text: Localized };

// Year-by-year chronicle of the club, shown on the About page.
export const chronicle: ChronicleEntry[] = [
  {
    year: "2014",
    text: {
      bg: "Още преди официалната церемония варненската група организира годишното общо събрание на Round Table България и посреща гости от няколко държави. Това е първото голямо събитие на бъдещия клуб. На 18 октомври се състои чартърната церемония.",
      en: "Even before the official ceremony, the Varna group organises the annual general meeting of Round Table Bulgaria and welcomes guests from several countries — the first big event of the future club. The charter ceremony takes place on 18 October.",
    },
  },
  {
    year: "2015",
    text: {
      bg: "Членовете участват като доброволци в първия фестивал на „Карин дом“, където събират средства за организацията. На 8 декември деца от Германия чрез Коледния конвой изпращат подаръци на малките пациенти в детско-юношеската психиатрия на УМБАЛ „Св. Марина“. Същия декември клубът организира и първия си благотворителен коледен бал.",
      en: "Members volunteer at the first Karin Dom festival, raising funds for the organisation. On 8 December, through the Christmas Convoy, children from Germany send presents to the young patients of the child and adolescent psychiatry ward at St. Marina University Hospital. That same December the club holds its first charity Christmas ball.",
    },
  },
  {
    year: "2016",
    text: {
      bg: "На 1 март варненската АГ болница получава нов кувьоз за новородени. RT5 събира своята част от средствата чрез коледния бал, а партньорите от „Благотворителност и спорт“ — чрез продажба на календар. На 16–18 септември във Варна клубът подписва документ за побратимяване с RT10 Букурещ.",
      en: "On 1 March the Varna maternity hospital receives a new incubator for newborns. RT5 raises its share of the funds through the Christmas ball, and its partners from Charity and Sport through the sale of a calendar. On 16–18 September in Varna the club signs a twinning agreement with RT10 Bucharest.",
    },
  },
  {
    year: "2017",
    text: {
      bg: "Коледният конвой достига за трета поредна година до децата в УМБАЛ „Св. Марина“. Варненският клуб организира гостуването на германската делегация, а коледният бал отново е посветен на неонатологията на АГ болницата „Проф. д-р Димитър Стаматов“.",
      en: "For the third year running the Christmas Convoy reaches the children at St. Marina University Hospital. The Varna club hosts the German delegation, and the Christmas ball is once again dedicated to the neonatology ward of the Prof. Dr. Dimitar Stamatov maternity hospital.",
    },
  },
  {
    year: "2019",
    text: {
      bg: "В памет на своя съосновател Георги Пейчинов общото събрание на RT5 учредява ежегодна стипендия. Тя започва с 1 000 лв. за млади хора от родния му Казанлък с постижения в науката, изкуството или спорта. По-късно в инициативата се включват и клубовете в София и Пловдив.",
      en: "In memory of its co-founder Georgi Peychinov, the RT5 general meeting establishes an annual scholarship. It starts at 1,000 BGN for young people from his home town of Kazanlak with achievements in science, the arts or sport. The clubs in Sofia and Plovdiv later join the initiative.",
    },
  },
  {
    year: "2020",
    text: {
      bg: "През октомври RT1 София е възстановен с десет нови членове. В собствената си история софийският клуб изрично отбелязва подкрепата на RT5 Варна, RT3 Пловдив и членове на Клуб 41.",
      en: "In October RT1 Sofia is re-established with ten new members. In its own history the Sofia club explicitly credits the support of RT5 Varna, RT3 Plovdiv and members of Club 41.",
    },
  },
  {
    year: "2024",
    text: {
      bg: "На 18–20 октомври Варна отбелязва десет години RT5. На 18 октомври в града се връчват стипендиите „Георги Пейчинов“. Програмата за 19 октомври събира юбилейното заседание на RT5 и чартърната церемония на Клуб 41 Варна.",
      en: "On 18–20 October Varna marks ten years of RT5. On 18 October the Georgi Peychinov scholarships are presented in the city. The programme for 19 October brings together RT5's anniversary meeting and the charter ceremony of Club 41 Varna.",
    },
  },
  {
    year: "2025–2026",
    text: {
      bg: "RT5 Варна и Клуб 41 Варна посвещават коледния бал през 2025 г. на „Раници с бъдеще“. Проектът си поставя за цел да осигури раници и учебни принадлежности на 100 деца от I до IV клас във Варненска област.",
      en: "RT5 Varna and Club 41 Varna dedicate the 2025 Christmas ball to “Backpacks with a Future”. The project sets out to provide backpacks and school supplies for 100 children in grades 1–4 across Varna Province.",
    },
  },
  {
    year: "2026",
    text: {
      bg: "На 17 октомври в София са връчени стипендиите „Георги Пейчинов“ с участието на трите клуба — Варна, София и Пловдив. За 4 декември 2026 г. RT5 Варна и Клуб 41 Варна са насрочили следващия благотворителен бал с каузата „Линейка за Варна“.",
      en: "On 17 October the Georgi Peychinov scholarships are presented in Sofia with all three clubs taking part — Varna, Sofia and Plovdiv. RT5 Varna and Club 41 Varna have scheduled the next charity ball for 4 December 2026, in support of the cause “An Ambulance for Varna”.",
    },
  },
];

/** A gallery photo. The pixel size lets the page lay the row out before it loads. */
export type Photo = { src: string; width: number; height: number };

export type InitiativeYear = {
  year: string;
  note?: Localized;
  photos: Photo[];
};

export type Initiative = {
  slug: string;
  name: Localized;
  blurb: Localized;
  body: Localized;
  cover: string;
  years: InitiativeYear[];
};

// The summary of each cause. The long-form story lives in `initiatives.ts`.
export const initiatives: Initiative[] = [
  {
    slug: "scholarship",
    name: { bg: "Стипендия „Георги Пейчинов“", en: "Georgi Peychinov Scholarship" },
    blurb: {
      bg: "Стипендия за талантливи млади хора в памет на наш основател.",
      en: "A scholarship for talented young people in memory of a founder.",
    },
    body: {
      bg: "Учредена през 2019 г. в памет на Георги Пейчинов, съосновател на клуба. Всяка година подкрепяме млади хора с постижения в науката, изкуството и спорта — заедно с RT1 София и RT3 Пловдив.",
      en: "Established in 2019 in memory of Georgi Peychinov, a co-founder of the club. Every year we support young people with achievements in science, the arts and sport — together with RT1 Sofia and RT3 Plovdiv.",
    },
    cover: "/initiatives/scholarship.jpg",
    years: [
      {
        year: "2024",
        note: { bg: "Награден фонд 10 000 лв.", en: "10,000 BGN prize fund." },
        photos: [{ src: "/photos/scholarship-georgi.jpg", width: 1200, height: 830 }],
      },
    ],
  },
  {
    slug: "christmas-convoy",
    name: { bg: "Коледен конвой", en: "Christmas Convoy" },
    blurb: {
      bg: "Доставяме подаръци и топлина там, където има нужда.",
      en: "Delivering presents and warmth where they are needed.",
    },
    body: {
      bg: "Всеки декември посрещаме международния Коледен конвой на Round Table Германия и заедно раздаваме хиляди подаръци на деца във Варна и региона.",
      en: "Every December we host Round Table Germany's international Christmas Convoy and together hand out thousands of presents to children in Varna and the region.",
    },
    cover: "/initiatives/christmas-convoy.jpg",
    // Newest year first; photos live in /public/photos/christmas-convoy/.
    years: [
      {
        year: "2025",
        photos: [
          { src: "/photos/christmas-convoy/2025-1.jpg", width: 1600, height: 1200 },
          { src: "/photos/christmas-convoy/2025-2.jpg", width: 1600, height: 1200 },
          { src: "/photos/christmas-convoy/2025-3.jpg", width: 1600, height: 1200 },
          { src: "/photos/christmas-convoy/2025-4.jpg", width: 1600, height: 1200 },
          { src: "/photos/christmas-convoy/2025-5.jpg", width: 1200, height: 1600 },
        ],
      },
      {
        year: "2024",
        photos: [
          { src: "/photos/christmas-convoy/2024-1.jpg", width: 1600, height: 1200 },
          { src: "/photos/christmas-convoy/2024-2.jpg", width: 1600, height: 1200 },
          { src: "/photos/christmas-convoy/2024-3.jpg", width: 1600, height: 1200 },
          { src: "/photos/christmas-convoy/2024-4.jpg", width: 1200, height: 1600 },
          { src: "/photos/christmas-convoy/2024-5.jpg", width: 744, height: 1600 },
        ],
      },
      {
        year: "2023",
        photos: [
          { src: "/photos/christmas-convoy/2023-1.jpg", width: 1600, height: 747 },
          { src: "/photos/christmas-convoy/2023-2.jpg", width: 1600, height: 1200 },
          { src: "/photos/christmas-convoy/2023-3.jpg", width: 768, height: 1024 },
          { src: "/photos/christmas-convoy/2023-4.jpg", width: 1600, height: 747 },
        ],
      },
      {
        year: "2022",
        photos: [
          { src: "/photos/christmas-convoy/2022-1.jpg", width: 1024, height: 768 },
          { src: "/photos/christmas-convoy/2022-2.jpg", width: 1024, height: 768 },
          { src: "/photos/christmas-convoy/2022-3.jpg", width: 1200, height: 1600 },
          { src: "/photos/christmas-convoy/2022-4.jpg", width: 1200, height: 1600 },
        ],
      },
    ],
  },
  {
    slug: "christmas-ball",
    name: { bg: "Благотворителен Коледен бал", en: "Charity Christmas Ball" },
    blurb: {
      bg: "Вечер на дарителство, която финансира каузите ни.",
      en: "An evening of giving that funds our causes.",
    },
    body: {
      bg: "Годишният ни бал събира приятели и партньори на клуба, за да съберем средства за каузите, които подкрепяме.",
      en: "Our annual ball brings together friends and partners of the club to raise funds for the causes we support.",
    },
    cover: "/initiatives/christmas-ball.jpg",
    // Newest year first; photos live in /public/photos/christmas-ball/.
    years: [
      {
        year: "2025",
        photos: [
          { src: "/photos/christmas-ball/2025-1.jpg", width: 1600, height: 1067 },
        ],
      },
      {
        year: "2024",
        photos: [
          { src: "/photos/christmas-ball/2024-1.jpg", width: 1600, height: 1067 },
          { src: "/photos/christmas-ball/2024-2.jpg", width: 1600, height: 1067 },
          { src: "/photos/christmas-ball/2024-3.jpg", width: 1600, height: 1067 },
          { src: "/photos/christmas-ball/2024-4.jpg", width: 1600, height: 1067 },
        ],
      },
      {
        year: "2023",
        photos: [
          { src: "/photos/christmas-ball/2023-1.jpg", width: 1600, height: 1200 },
          { src: "/photos/christmas-ball/2023-2.jpg", width: 1200, height: 1600 },
          { src: "/photos/christmas-ball/2023-3.jpg", width: 1200, height: 1600 },
        ],
      },
      {
        year: "2019",
        photos: [
          { src: "/photos/christmas-ball/2019-1.jpg", width: 1600, height: 1067 },
          { src: "/photos/christmas-ball/2019-2.jpg", width: 1600, height: 1067 },
          { src: "/photos/christmas-ball/2019-3.jpg", width: 1600, height: 1084 },
          { src: "/photos/christmas-ball/2019-4.jpg", width: 1600, height: 1067 },
        ],
      },
    ],
  },
];

export type ClubEvent = {
  /** ISO date (YYYY-MM-DD) or a bare year label. */
  date: string;
  /** Last day of a multi-day event, ISO date. */
  endDate?: string;
  title: Localized;
  blurb?: Localized;
  /** Force "upcoming" for entries without an exact date. */
  upcoming?: boolean;
};

// An event with an exact date moves from "upcoming" to "past" by itself: the
// events page compares it with the day the site was last built.
export const events: ClubEvent[] = [
  {
    date: "2026-12-05",
    endDate: "2026-12-12",
    title: { bg: "Коледен конвой 2026", en: "Christmas Convoy 2026" },
    blurb: {
      bg: "Международните организатори са обявили пътуването на конвоя за 5–12 декември.",
      en: "The international organisers have announced the convoy's journey for 5–12 December.",
    },
  },
  {
    date: "2026-12-04",
    title: {
      bg: "Благотворителен коледен бал „Линейка за Варна“",
      en: "Charity Christmas Ball: “An Ambulance for Varna”",
    },
    blurb: {
      bg: "20:00 ч., хотел „Астор Гардън“. RT5 Варна и Клуб 41 Варна набират средства за нова линейка за спешните екипи във Варна.",
      en: "8 p.m., Astor Garden Hotel. RT5 Varna and Club 41 Varna are raising funds for a new ambulance for Varna's emergency teams.",
    },
  },
  {
    date: "2026-10-17",
    title: {
      bg: "Стипендия „Георги Пейчинов“ — седмо издание",
      en: "Georgi Peychinov Scholarship — seventh edition",
    },
    blurb: {
      bg: "Церемония в София, Общински културен институт „Красно село“: 140 кандидатури, 15 финалисти и над 12 000 евро стипендии и награди.",
      en: "Ceremony in Sofia at the Krasno Selo Municipal Cultural Institute: 140 applications, 15 finalists and more than €12,000 in scholarships and awards.",
    },
  },
  {
    date: "2025-12-04",
    title: {
      bg: "Благотворителен коледен бал „Раници с бъдеще“",
      en: "Charity Christmas Ball: “Backpacks with a Future”",
    },
    blurb: {
      bg: "Балът е посветен на деца от област Варна, чиито семейства имат нужда от подкрепа за началото на учебната година.",
      en: "Dedicated to children in Varna Province whose families need support for the start of the school year.",
    },
  },
  {
    date: "2024-10-18",
    endDate: "2024-10-20",
    title: { bg: "10 години RT5 Варна", en: "RT5 Varna 10 Years Anniversary" },
    blurb: { bg: "Юбилеен уикенд и чартиране на Клуб 41.", en: "Anniversary weekend and Club 41 charter." },
  },
  {
    date: "2023",
    title: { bg: "Euromeeting 5", en: "Euromeeting 5" },
    blurb: {
      bg: "RT5 Варна е домакин на Евромитинг 5 във Варна.",
      en: "RT5 Varna hosts Euromeeting 5 in Varna.",
    },
  },
  {
    date: "2023",
    title: { bg: "ФАСOFF: почистване", en: "FASOFF cleanup initiative" },
    blurb: { bg: "Инициатива за по-чиста градска среда.", en: "An initiative for a cleaner city." },
  },
];

export const contact = {
  email: "hello@rt5varna.com",
  facebook: "https://www.facebook.com/rt5varna",
  city: { bg: "Варна, България", en: "Varna, Bulgaria" } as Localized,
};

/** The wider Round Table network, linked from the footer. */
export const network = [
  { href: "https://www.rtbulgaria.org", label: "Round Table Bulgaria" },
  { href: "https://round-table.org/", label: "Round Table International" },
];

/** Formspree endpoint. Replace the ID with the club's real form. */
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/your-form-id";
