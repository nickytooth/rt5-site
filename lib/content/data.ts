import type { Localized } from "@/lib/i18n";

/**
 * Structured club content.
 *
 * NOTE: member names and photos are placeholders seeded from public info.
 * The club will supply final names + portraits. Set `photo` to a path under
 * /public (e.g. "/members/ivan.jpg"); when null, a branded monogram is shown.
 */

export type Person = {
  name: string;
  role?: Localized;
  photo?: string | null;
  founding?: boolean;
  rip?: boolean;
  tags?: string[];
};

// Founders first (they lead the roster regardless of current status).
export const foundingMembers: Person[] = [
  { name: "Емил Лазаров", photo: "/members/emil-lazarov.jpg", founding: true, tags: ["Founding Member", "Old Tabler", "Club 41"] },
  { name: "Димитър Венков", photo: "/members/dimitar-venkov.jpg", founding: true, tags: ["Founding Member", "Old Tabler", "Club 41"] },
  { name: "Георги Пейчинов", photo: "/members/georgi-peychinov.jpg", founding: true, rip: true, tags: ["Founding Member", "RIP"] },
];

// 2026 board.
export const board: Person[] = [
  { name: "Добрин Добрев", role: { bg: "Президент", en: "President" }, photo: "/members/dobrin-dobrev.jpg" },
  { name: "Димитър Василев", role: { bg: "Секретар", en: "Secretary" }, photo: "/members/dimitar-vasilev.jpg" },
  { name: "Алекс Пейчев", role: { bg: "IRO", en: "IRO" }, photo: "/members/alex-peychev.jpg" },
];

// Active members, alphabetical (Bulgarian).
export const members: Person[] = [
  { name: "Джунейт Вахид", photo: "/members/juneyt-vahid.jpg" },
  { name: "Иван Куртлаков", photo: "/members/ivan-kurtlakov.jpg" },
  { name: "Ивелин Христов", photo: "/members/ivelin-hristov.jpg" },
  { name: "Красен Попов", photo: "/members/krasen-popov.jpg" },
  { name: "Михаил Желязков", photo: "/members/mihail-zhelyazkov.jpg" },
  { name: "Николай Георгиев", photo: "/members/nikolay-georgiev.jpg" },
  { name: "Николай Димитров", photo: "/members/nikolay-dimitrov.jpg" },
  { name: "Христиан Каназирев", photo: "/members/hristian-kanazirev.jpg" },
];

// Old Tablers (Club 41), alphabetical (Bulgarian).
export const oldTablers: Person[] = [
  { name: "Емилиан Диков", photo: "/members/emilian-dikov.jpg", tags: ["Old Tabler", "Club 41"] },
  { name: "Искрен Георгиев", photo: "/members/iskren-georgiev.jpg", tags: ["Old Tabler", "Club 41"] },
  { name: "Красимир Тодоров", photo: "/members/krasimir-todorov.jpg", tags: ["Old Tabler", "Club 41"] },
  { name: "Николай Балачев", photo: "/members/nikolay-balachev.jpg", tags: ["Old Tabler", "Club 41"] },
  { name: "Радослав Кичуков", photo: "/members/radoslav-kichukov.jpg", tags: ["Old Tabler", "Club 41"] },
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
  { value: "2013", label: { bg: "във Варна от", en: "in Varna since" } },
];

export type Milestone = { year: string; title: Localized };

export const milestones: Milestone[] = [
  {
    year: "2013",
    title: { bg: "Четирима мъже от Варна започват да се събират.", en: "Four guys from Varna start meeting." },
  },
  {
    year: "2014",
    title: {
      bg: "Официално чартиране на 18.10 с кръстник RT 6 Форли, Италия.",
      en: "Officially chartered on 18.10, with godparents RT 6 Forlì, Italy.",
    },
  },
  {
    year: "2024",
    title: { bg: "10 години RT5 и чартиране на Клуб 41 Варна.", en: "10 years of RT5 and the charter of Club 41 Varna." },
  },
];

export type InitiativeYear = {
  year: string;
  note?: Localized;
  photos: string[];
};

export type Initiative = {
  slug: string;
  name: Localized;
  blurb: Localized;
  body: Localized;
  cover: string;
  years: InitiativeYear[];
};

export const initiatives: Initiative[] = [
  {
    slug: "scholarship",
    name: { bg: "Стипендия „Георги Пейчинов“", en: "Georgi Peychinov Scholarship" },
    blurb: {
      bg: "Стипендия за талантливи млади хора в памет на наш основател.",
      en: "A scholarship for talented young people in memory of a founder.",
    },
    body: {
      bg: "Учредена в памет на Георги Пейчинов, един от основателите на клуба. Всяка година подкрепяме млад човек с награден фонд от 10 000 лв.",
      en: "Created in memory of Georgi Peychinov, one of the club's founders. Each year we support a young person with a 10,000 BGN prize fund.",
    },
    cover: "/initiatives/scholarship.jpg",
    years: [
      { year: "2024", note: { bg: "Награден фонд 10 000 лв.", en: "10,000 BGN prize fund." }, photos: ["/photos/scholarship-georgi.jpg"] },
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
      bg: "Всяка Коледа клубът събира и раздава подаръци на деца и семейства в нужда във Варна и региона.",
      en: "Every Christmas the club gathers and delivers presents to children and families in need across Varna and the region.",
    },
    cover: "/initiatives/christmas-convoy.jpg",
    years: [{ year: "2023", photos: ["/photos/event-1.jpg", "/photos/event-2.jpg"] }],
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
    years: [{ year: "2023", photos: ["/photos/event-3.jpg"] }],
  },
];

export type ClubEvent = {
  date: string; // ISO or year label
  title: Localized;
  blurb?: Localized;
  upcoming?: boolean;
};

export const events: ClubEvent[] = [
  {
    date: "2024-10-18",
    title: { bg: "10 години RT5 Варна", en: "RT5 Varna 10 Years Anniversary" },
    blurb: { bg: "Юбилеен уикенд и чартиране на Клуб 41.", en: "Anniversary weekend and Club 41 charter." },
  },
  {
    date: "2024",
    title: { bg: "Euromeeting 5", en: "Euromeeting 5" },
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

/** Formspree endpoint. Replace the ID with the club's real form. */
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/your-form-id";
