import type { Localized } from "@/lib/i18n";

/**
 * The long-form story of each initiative, shown on its own page under the
 * summary from `data.ts`. Kept in a separate file so that these texts are not
 * shipped with the home page, which only needs the summaries.
 *
 * Each story is a list of blocks, rendered in order:
 *  - `text`: an optional heading and paragraphs (the first block is the lead)
 *  - `years`: a heading and one row per year or edition
 */

export type StoryRow = { label: Localized; text: Localized };

export type StoryBlock =
  | { type: "text"; heading?: Localized; paragraphs: Localized[] }
  | { type: "years"; heading: Localized; rows: StoryRow[]; note?: Localized };

const year = (y: string): Localized => ({ bg: y, en: y });

export const initiativeStories: Record<string, StoryBlock[]> = {
  scholarship: [
    {
      type: "text",
      paragraphs: [
        {
          bg: "Стипендията „Георги Пейчинов“ започва в Казанлък с петима кандидати. На 25 януари 2020 г. първата стипендия от 1 000 лв. получава 16-годишният шахматист Цветан Стоянов, а младата пианистка Адриана Узунова е отличена със специална парична награда. Седем издания по-късно, през октомври 2026 г., за стипендията в София вече има 140 кандидатури. Всички 15 финалисти получават подкрепа, а общата стойност на стипендиите и наградите надхвърля 12 000 евро.",
          en: "The Georgi Peychinov Scholarship began in Kazanlak with five applicants. On 25 January 2020 the first scholarship of 1,000 BGN went to 16-year-old chess player Tsvetan Stoyanov, and the young pianist Adriana Uzunova received a special cash award. Seven editions later, in October 2026, the scholarship in Sofia drew 140 applications. All 15 finalists received support, and the total value of the scholarships and awards exceeded €12,000.",
        },
      ],
    },
    {
      type: "text",
      heading: {
        bg: "Кой е Георги Пейчинов и защо стипендията носи неговото име",
        en: "Who Georgi Peychinov was and why the scholarship bears his name",
      },
      paragraphs: [
        {
          bg: "Георги Дечков Пейчинов е от Казанлък, съосновател и президент на Round Table 5 Варна. След като Георги си отива на 33 години, приятелите му от клуба решават всяка година да подпомагат млади хора от родния му град с постижения в науката, изкуството или спорта. Решението е взето от общото събрание на RT5 Варна и е обявено от Община Казанлък на 4 декември 2019 г. Така 2019 г. е годината на учредяването, а 2020 г. — на първото връчване.",
          en: "Georgi Dechkov Peychinov came from Kazanlak and was a co-founder and president of Round Table 5 Varna. After Georgi passed away at the age of 33, his friends from the club decided to support, every year, young people from his home town with achievements in science, the arts or sport. The decision was taken by the general meeting of RT5 Varna and announced by Kazanlak Municipality on 4 December 2019. That makes 2019 the year the scholarship was founded and 2020 the year it was first awarded.",
        },
        {
          bg: "Семейството на Георги участва лично в тази история. През 2022 г. баща му Дечко Пейчинов, тогава директор на Професионалната гимназия по транспорт в Казанлък, получава почетния знак на Round Table Италия. Две години по-късно той лично връчва във Варна отличието на Мехмет Пийадеджи, ученик от казанлъшката математическа гимназия, награден за постиженията си в науката.",
          en: "Georgi's family is personally part of this story. In 2022 his father, Dechko Peychinov, then headmaster of the Vocational High School of Transport in Kazanlak, received the badge of honour of Round Table Italy. Two years later, in Varna, he personally presented the award to Mehmet Piyadedzhi, a student at Kazanlak's mathematics high school recognised for his achievements in science.",
        },
      ],
    },
    {
      type: "years",
      heading: {
        bg: "Седемте издания от 2020 до 2026 г.",
        en: "The seven editions, 2020–2026",
      },
      rows: [
        {
          label: { bg: "2020 · Казанлък", en: "2020 · Kazanlak" },
          text: {
            bg: "На 25 януари RT5 Варна връчва първата стипендия. Носителят ѝ Цветан Костов Стоянов вече е европейски шампион по шахмат и международен майстор на FIDE. Специалната награда за Адриана Узунова е за успехите ѝ на национални и международни конкурси по пиано.",
            en: "On 25 January RT5 Varna presents the first scholarship. Its recipient, Tsvetan Kostov Stoyanov, is already a European chess champion and a FIDE International Master. The special award for Adriana Uzunova recognises her success at national and international piano competitions.",
          },
        },
        {
          label: { bg: "2021 · Казанлък", en: "2021 · Kazanlak" },
          text: {
            bg: "На 16 октомври в галерия „Иван Милев“ първоначалният фонд от 2 500 лв. е увеличен на 3 000 лв. Християна Харалампиева получава 1 000 лв. Отличени са също Тома Вълков, Екатерина Димитрова, Александра Иглева и дуетът Никсън Цветков и Александра Дечева.",
            en: "On 16 October at the Ivan Milev Gallery the initial fund of 2,500 BGN is raised to 3,000 BGN. Hristiyana Haralampieva receives 1,000 BGN. Toma Valkov, Ekaterina Dimitrova, Aleksandra Igleva and the duo Nikson Tsvetkov and Aleksandra Decheva are also honoured.",
          },
        },
        {
          label: { bg: "2022 · Казанлък", en: "2022 · Kazanlak" },
          text: {
            bg: "На 15 октомври в музей „Чудомир“ са отличени 16 деца и младежи от Казанлък и региона. Обявеният фонд е 5 000 лв., а действително връчените стипендии са за близо 8 000 лв. Гост на церемонията е учителят по физика Теодосий Теодосиев.",
            en: "On 15 October at the Chudomir Museum, 16 children and young people from Kazanlak and the region are honoured. The announced fund is 5,000 BGN, while the scholarships actually awarded total nearly 8,000 BGN. The guest of the ceremony is physics teacher Teodosiy Teodosiev.",
          },
        },
        {
          label: { bg: "2023 · Казанлък", en: "2023 · Kazanlak" },
          text: {
            bg: "Конкурсът обхваща цялата област Стара Загора. От 35 кандидатури до финала достигат 21. В читалище „Искра – 1860“ са раздадени над 12 000 лв. Кристиян Петров получава първата награда от 3 000 лв.",
            en: "The competition covers the whole of Stara Zagora Province. Of 35 applications, 21 reach the final. More than 12,000 BGN is awarded at the Iskra 1860 community centre. Kristiyan Petrov receives the first prize of 3,000 BGN.",
          },
        },
        {
          label: { bg: "2024 · Варна", en: "2024 · Varna" },
          text: {
            bg: "За десетгодишнината на RT5 Варна церемонията гостува в града на клуба учредител. Кандидатстват 100 младежи от цялата страна, а 15 стигат до финала. Обявеният фонд е 10 000 лв. Голямата награда печели 15-годишният Кристиан Ивковски от Варна, който сам разработва физичен експеримент с процепите на Йънг.",
            en: "For RT5 Varna's tenth anniversary the ceremony comes to the home city of the founding club. A hundred young people from across the country apply and 15 reach the final. The announced fund is 10,000 BGN. The grand prize goes to 15-year-old Kristian Ivkovski from Varna, who independently developed a physics experiment with Young's double slits.",
          },
        },
        {
          label: { bg: "2025 · Казанлък", en: "2025 · Kazanlak" },
          text: {
            bg: "Под мотото „Вдъхновение за бъдещето“ клубовете от Варна, София и Пловдив връчват близо 20 стипендии при обявен фонд от 10 000 лв. Церемонията открива бившият стипендиант Кристиян Петров. Сред отличените са Магдалена Петкова, шахматистите Ния и Нико Малчеви и вокалното трио „Антим“.",
            en: "Under the motto “Inspiration for the Future”, the clubs from Varna, Sofia and Plovdiv present nearly 20 scholarships from an announced fund of 10,000 BGN. The ceremony is opened by former scholarship holder Kristiyan Petrov. Those honoured include Magdalena Petkova, chess players Niya and Niko Malchevi, and the vocal trio Antim.",
          },
        },
        {
          label: { bg: "2026 · София", en: "2026 · Sofia" },
          text: {
            bg: "На 17 октомври в Общинския културен институт „Красно село“ се провежда седмото издание. Публичната покана обявява 10 000 евро. След церемонията международната база на Round Table отчита над 12 000 евро в стипендии и награди, 140 кандидатури и 15 финалисти. Сред стипендиантите е тенисистката Елеонора Тонева от столичното 7. СУ.",
            en: "The seventh edition takes place on 17 October at the Krasno Selo Municipal Cultural Institute. The public call announces €10,000. After the ceremony, Round Table's international database records more than €12,000 in scholarships and awards, 140 applications and 15 finalists. The scholarship holders include tennis player Eleonora Toneva from Sofia's 7th Secondary School.",
          },
        },
      ],
    },
    {
      type: "text",
      heading: { bg: "Как се избира стипендиант", en: "How a scholarship holder is chosen" },
      paragraphs: [
        {
          bg: "Условията се определят за всяко издание. През 2024 г. например могат да участват младежи на 12–19 години, класирани от първо до трето място на национално състезание или от първо до осмо на международно. През 2026 г. поканата е насочена към ученици от София и София област и оценява развитието им през последните 24 месеца.",
          en: "The terms are set for each edition. In 2024, for example, entry was open to young people aged 12–19 who had placed first to third in a national competition, or first to eighth in an international one. In 2026 the call was aimed at students from Sofia and Sofia Province and assessed their development over the previous 24 months.",
        },
        {
          bg: "За изданието в София учениците са разделени в две групи — V–VIII клас и IX–XII клас. Всеки може да кандидатства сам или да бъде предложен от родител, учител, треньор, училище, клуб или организация. Към номинацията се прилагат доказателства за постиженията. Журито преценява колко оспорвано е било състезанието, какъв е личният принос на ученика, как се е развивал и каква следваща цел си поставя. Обявената голяма награда е 1 500 евро, а срокът за това издание е бил 11 октомври 2026 г.",
          en: "For the Sofia edition, students were divided into two groups — grades 5–8 and grades 9–12. Anyone could apply on their own or be nominated by a parent, teacher, coach, school, club or organisation, with evidence of their achievements attached to the nomination. The jury weighed how competitive the contest had been, the student's personal contribution, how they had developed and what goal they were setting next. The announced grand prize was €1,500, and the deadline for this edition was 11 October 2026.",
        },
      ],
    },
    {
      type: "text",
      heading: {
        bg: "Мястото ѝ в историята на Round Table",
        en: "Its place in Round Table history",
      },
      paragraphs: [
        {
          bg: "Каузата тръгва от RT5 Варна, а с годините зад нея застават RT1 София, RT3 Пловдив и Round Table България. За варненското издание през 2024 г. е документирано, че членовете на трите клуба финансират стипендиите с лични средства. Според RT5 Варна инициативата получава признание от региона SEM на Round Table като „Стипендия на годината“. През 2026 г. тя вече е включена и в международната база Tabler.Wiki като пример за други клубове.",
          en: "The cause began with RT5 Varna, and over the years RT1 Sofia, RT3 Plovdiv and Round Table Bulgaria have stood behind it. For the 2024 Varna edition it is documented that the members of the three clubs funded the scholarships out of their own pockets. According to RT5 Varna, the initiative was recognised by Round Table's SEM region as “Scholarship of the Year”. In 2026 it was also added to the international Tabler.Wiki database as an example for other clubs.",
        },
        {
          bg: "Един от най-хубавите моменти в тази история е завръщането на Кристиян Петров. През 2023 г. той излиза на сцената в Казанлък, за да получи стипендия. През 2025 г. се връща в същото читалище, за да открие церемонията и да насърчи следващите кандидати. Така млад човек, получил подкрепа в памет на Георги, две години по-късно вече посреща следващите стипендианти.",
          en: "One of the finest moments in this story is the return of Kristiyan Petrov. In 2023 he walked onto the stage in Kazanlak to receive a scholarship. In 2025 he came back to the same community centre to open the ceremony and encourage the next applicants. A young man who was supported in Georgi's memory was, two years later, welcoming the next scholarship holders.",
        },
      ],
    },
  ],

  "christmas-convoy": [
    {
      type: "text",
      paragraphs: [
        {
          bg: "На 8 декември 2015 г. в детско-юношеската психиатрия на УМБАЛ „Св. Марина“ във Варна пристигат коледни подаръци, подготвени от деца в Германия. Доброволците ги връчват лично на малките пациенти, а после посещават и център за настаняване от семеен тип във „Владиславово“. Това е първото идване на международния Коледен конвой в България, а негов домакин е Round Table 5 Варна. Клубът съществува едва от година.",
          en: "On 8 December 2015, Christmas presents prepared by children in Germany arrived at the child and adolescent psychiatry ward of St. Marina University Hospital in Varna. The volunteers handed them to the young patients in person and then visited a family-type residential care centre in the Vladislavovo district. It was the first time the international Christmas Convoy had come to Bulgaria, and its host was Round Table 5 Varna — a club barely a year old.",
        },
      ],
    },
    {
      type: "text",
      heading: {
        bg: "Как една кутия стига от дете до дете",
        en: "How a box travels from one child to another",
      },
      paragraphs: [
        {
          bg: "Идеята се ражда през 2001 г. покрай работата на Round Table Германия с детско селище в Румъния. Мотото е „Деца помагат на деца“. Германско дете избира подарък за свой връстник, опакова го със семейството си и често добавя картичка с лично пожелание. Така всяка кутия е различна. Във варненските акции са описани играчки, цветни моливи и други ученически пособия, лакомства и дрехи.",
          en: "The idea was born in 2001 out of Round Table Germany's work with a children's village in Romania. Its motto is “Children helping children”. A child in Germany chooses a present for a child of the same age, wraps it with their family and often adds a card with a personal wish — so every box is different. Accounts of the Varna campaigns mention toys, coloured pencils and other school supplies, treats and clothes.",
        },
        {
          bg: "Ролята на RT5 Варна е да посрещне германския екип и да стигне заедно с него до самите деца. Варненските членове работят с общини, учители и лекари. Освен в детските отделения в града, те насочват конвоя към училища и детски градини в по-малки населени места. Емил Лазаров от RT5 разказва през 2017 г., че някои деца се колебаели дори да докоснат подаръка си. В такива моменти доброволците оставали с тях и с учителите им, докато се престрашат сами да отворят кутията.",
          en: "RT5 Varna's role is to welcome the German team and travel with them all the way to the children. The Varna members work with municipalities, teachers and doctors. Beyond the children's wards in the city, they direct the convoy to schools and kindergartens in smaller towns and villages. In 2017 Emil Lazarov of RT5 recalled that some children hesitated even to touch their present. In those moments the volunteers stayed with them and their teachers until they found the courage to open the box themselves.",
        },
      ],
    },
    {
      type: "years",
      heading: { bg: "Как се разраства конвоят", en: "How the convoy has grown" },
      rows: [
        {
          label: year("2015"),
          text: {
            bg: "По спомена на Емил Лазаров първата акция започва с около 200 подаръка. Отделението на „Св. Марина“ е избрано и за да привлече внимание към децата, които се лекуват там.",
            en: "As Emil Lazarov recalls, the first campaign began with around 200 presents. The ward at St. Marina was chosen in part to draw attention to the children being treated there.",
          },
        },
        {
          label: year("2016"),
          text: {
            bg: "Подаръците достигат до деца във Варна и община Долни чифлик, включително в детски градини и начални класове. В равносметката си от следващата година организаторите посочват 2 500 раздадени пакета.",
            en: "The presents reach children in Varna and the municipality of Dolni Chiflik, including kindergartens and primary classes. Looking back the following year, the organisers cite 2,500 parcels handed out.",
          },
        },
        {
          label: year("2017"),
          text: {
            bg: "От 4 до 7 декември RT5 Варна и Round Table Германия раздават 4 500 подаръка. Маршрутът включва Велики Преслав, Девня, Чернево, Кичево, Константиново, община Долни чифлик и Варна. На 7 декември пациентите в детската психиатрия на „Св. Марина“ получават подаръци за трета поредна година.",
            en: "From 4 to 7 December RT5 Varna and Round Table Germany hand out 4,500 presents. The route takes in Veliki Preslav, Devnya, Chernevo, Kichevo, Konstantinovo, the municipality of Dolni Chiflik and Varna. On 7 December the patients of the children's psychiatry ward at St. Marina receive presents for the third year in a row.",
          },
        },
        {
          label: year("2018"),
          text: {
            bg: "В Долни чифлик с конвоя пристигат 20 доброволци. БНР съобщава, че през тази година подаръци са предвидени за 10 000 деца общо в България, в областите Варна, Шумен и Пловдив.",
            en: "Twenty volunteers arrive in Dolni Chiflik with the convoy. Bulgarian National Radio reports that this year presents are planned for a total of 10,000 children in Bulgaria, across the provinces of Varna, Shumen and Plovdiv.",
          },
        },
        {
          label: year("2019"),
          text: {
            bg: "Доброволци от германския RT235 Амберг-Зулцбах описват как с местните членове на Round Table посещават училища и детски градини в селата около Варна и отварят пакетите заедно с децата. RT5 пази събитието в клубния си архив като Christmas Present Tour 2019.",
            en: "Volunteers from Germany's RT235 Amberg-Sulzbach describe visiting schools and kindergartens in the villages around Varna with local Round Table members, opening the parcels together with the children. RT5 keeps the event in its club archive as Christmas Present Tour 2019.",
          },
        },
        {
          label: year("2024"),
          text: {
            bg: "Германски участник описва камиона за Варна с точно 4 077 пакета на борда. Екипът, посетил Варна и Шумен, отчита около 4 100 лично връчени подаръка за три дни.",
            en: "A German participant describes the truck bound for Varna with exactly 4,077 parcels on board. The team that visited Varna and Shumen reports around 4,100 presents handed over in person in three days.",
          },
        },
        {
          label: year("2025"),
          text: {
            bg: "Варна отново е посочена като дестинация от германски участник в конвоя. Раздават се над 2 500 подаръка. В съседната община Шумен са предвидени над 1 100 подаръка.",
            en: "Varna is again named as a destination by a German participant in the convoy. More than 2,500 presents are handed out, with over 1,100 more planned for the neighbouring municipality of Shumen.",
          },
        },
      ],
      note: {
        bg: "За 2026 г. международните организатори са обявили пътуването за 5–12 декември.",
        en: "For 2026 the international organisers have announced the journey for 5–12 December.",
      },
    },
  ],

  "christmas-ball": [
    {
      type: "text",
      paragraphs: [
        {
          bg: "Историята на бала започва през 2015 г., когато „Раунд Тейбъл 5 Варна“ и „Благотворителност и спорт“ обединяват две дарителски инициативи, за да купят кувьоз за варненската АГ болница. През следващите години гостите на бала помагат на деца с диабет, на новородени, на деца, нуждаещи се от хипотерапия, и на ученици от област Варна. За 2026 г. „Раунд Тейбъл 5 Варна“ и „Клуб 41 Варна“ са избрали каузата „Линейка за Варна“.",
          en: "The story of the ball begins in 2015, when Round Table 5 Varna and Charity and Sport joined two fundraising initiatives to buy an incubator for Varna's maternity hospital. In the years since, guests of the ball have helped children with diabetes, newborns, children in need of hippotherapy and schoolchildren across Varna Province. For 2026, Round Table 5 Varna and Club 41 Varna have chosen the cause “An Ambulance for Varna”.",
        },
      ],
    },
    {
      type: "years",
      heading: { bg: "Балът през годините", en: "The ball through the years" },
      rows: [
        {
          label: year("2015"),
          text: {
            bg: "Кувьоз за недоносените бебета във Варна. RT5 Варна организира първия си коледен бал, а партньорите от „Благотворителност и спорт“ издават календар. Фотографът Николай Иванов подбира за него 12 от над 100 свои снимки от тренировките на групата. С приходите от бала и календара е закупен нов кувьоз от Германия. На 1 март 2016 г. БНТ отразява предаването му на СБАГАЛ „Проф. д-р Димитър Стаматов“ във Варна.",
            en: "An incubator for premature babies in Varna. RT5 Varna holds its first Christmas ball, while its partners from Charity and Sport publish a calendar, for which photographer Nikolay Ivanov selects 12 of more than 100 of his photos from the group's training sessions. The proceeds from the ball and the calendar buy a new incubator from Germany. On 1 March 2016 Bulgarian National Television covers its handover to the Prof. Dr. Dimitar Stamatov maternity hospital in Varna.",
          },
        },
        {
          label: year("2016"),
          text: {
            bg: "Подкрепа за деца с диабет. Вторият бал е организиран с асоциация „Докосни дъгата“ и е обявен за 7 декември, 20:00 ч., в хотел „Димят“. В архива на Round Table България е запазена снимка, на която Георги Пейчинов и Красимир Тодоров връчват на асоциацията и д-р Денислава Ангелова чек за 3 500 лв. Кампанията се свързва с инсулинови помпи за деца в УМБАЛ „Св. Марина“.",
            en: "Support for children with diabetes. The second ball is organised with the Touch the Rainbow association and announced for 7 December, 8 p.m., at the Dimyat Hotel. The Round Table Bulgaria archive preserves a photo of Georgi Peychinov and Krasimir Todorov presenting the association and Dr. Denislava Angelova with a cheque for 3,500 BGN. The campaign is linked to insulin pumps for children at St. Marina University Hospital.",
          },
        },
        {
          label: year("2017"),
          text: {
            bg: "Апаратура за неонатологията на АГ болницата. „Благотворителен коледен бал – Раунд Тейбъл и приятели“ е обявен за 11 декември в Арт салона на Радио Варна. С него завършва седмицата, в която доброволците от Коледния конвой раздават подаръци във Варна и региона. Със средства от бала е закупена апаратура за прецизно подаване на кислород на новородени.",
            en: "Equipment for the maternity hospital's neonatology ward. The “Charity Christmas Ball – Round Table and Friends” is announced for 11 December at Radio Varna's Art Salon, closing the week in which Christmas Convoy volunteers hand out presents in Varna and the region. Funds from the ball buy equipment for the precise delivery of oxygen to newborns.",
          },
        },
        {
          label: year("2023"),
          text: {
            bg: "Хипотерапия за 24 деца. Със средствата от коледния бал са платени терапевтични занимания с коне за 24 деца.",
            en: "Hippotherapy for 24 children. The proceeds of the Christmas ball pay for therapeutic sessions with horses for 24 children.",
          },
        },
        {
          label: year("2024"),
          text: {
            bg: "Втора поредна година в подкрепа на хипотерапията. Балът е обявен за 10 декември 2024 г.",
            en: "A second consecutive year in support of hippotherapy. The ball is announced for 10 December 2024.",
          },
        },
        {
          label: year("2025"),
          text: {
            bg: "„Раници с бъдеще“. На 4 декември 2025 г. RT5 Варна и „Клуб 41 Варна“ посвещават бала на деца от област Варна, чиито семейства се нуждаят от подкрепа за началото на учебната година. През 2026 г. проектът осигурява комплекти с ергономична раница, тетрадки, пособия за писане и рисуване, кутия за храна и бутилка за вода. Първоначалната клубна цел е 100 деца, а в международното описание е посочен целеви обхват около 100–110 деца. Проектът получава регионалното отличие SEM Service Project of the Year 2025–2026, обявено в Ларнака, Кипър.",
            en: "“Backpacks with a Future”. On 4 December 2025 RT5 Varna and Club 41 Varna dedicate the ball to children in Varna Province whose families need support for the start of the school year. In 2026 the project provides kits with an ergonomic backpack, notebooks, writing and drawing supplies, a lunch box and a water bottle. The club's initial goal is 100 children, while the international description cites a target of around 100–110. The project receives the regional award SEM Service Project of the Year 2025–2026, announced in Larnaca, Cyprus.",
          },
        },
        {
          label: year("2026"),
          text: {
            bg: "„Линейка за Варна“. RT5 Варна и „Клуб 41 Варна“ набират средства за закупуването на нова линейка, която да подпомага екипите при спешни повиквания във Варна. Балът е насрочен за 4 декември 2026 г., от 20:00 ч., в хотел „Астор Гардън“.",
            en: "“An Ambulance for Varna”. RT5 Varna and Club 41 Varna are raising funds to buy a new ambulance to support the teams responding to emergency calls in Varna. The ball is scheduled for 4 December 2026, from 8 p.m., at the Astor Garden Hotel.",
          },
        },
      ],
    },
  ],
};
