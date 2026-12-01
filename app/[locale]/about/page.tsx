import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Timeline } from "@/components/ui/Timeline";
import { YearList } from "@/components/ui/YearList";
import { JoinCta } from "@/components/site/JoinCta";
import { getUI } from "@/lib/content/ui";
import { chronicle, milestones, principles } from "@/lib/content/data";
import { isLocale, pick, type Locale } from "@/lib/i18n";

const kicker = "text-xs font-semibold uppercase tracking-[0.24em] text-gold-deep";
const frame =
  "relative overflow-hidden rounded-[var(--radius-lg)] bg-surface-2 shadow-[0_24px_60px_-28px_oklch(0.2_0.02_70_/_0.35)]";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const ui = getUI(l);

  return (
    <>
      <PageHeader title={ui.nav.about} lead={ui.history.slogan} />

      {/* who we are (light) */}
      <section
        data-surface="light"
        className="border-t border-line py-20 sm:py-28"
        style={{ background: "var(--surface)" }}
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <Reveal>
                <p className={kicker}>{ui.about.kicker}</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 max-w-xl font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-[2.9rem]">
                  {ui.aboutPage.title}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                  {ui.aboutPage.lead}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                  {ui.aboutPage.body}
                </p>
              </Reveal>
            </div>

            {/* the whole club in one frame */}
            <Reveal delay={0.1}>
              <div className={`${frame} aspect-[3/2]`}>
                <Image
                  src="/photos/hero.jpg"
                  alt={ui.aboutPage.imageAlt}
                  fill
                  sizes="(max-width: 1023px) calc(100vw - 40px), 520px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* history */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
            <div>
              <Reveal>
                <p className={kicker}>{ui.aboutPage.historyKicker}</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {ui.history.title}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                  {ui.history.lead}
                </p>
              </Reveal>
              <div className="mt-6 max-w-xl space-y-6">
                {ui.history.paragraphs.map((paragraph, i) => (
                  <Reveal key={i} delay={0.12 + i * 0.05}>
                    <p className="text-base leading-[1.75] text-muted">{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <Reveal>
                <p className="mb-6 text-xs font-semibold uppercase tracking-wide text-faint">
                  {ui.history.milestones}
                </p>
              </Reveal>
              <Timeline items={milestones} locale={l} />
            </div>
          </div>

          {/* year-by-year chronicle */}
          <div className="mt-14 sm:mt-16">
            <Reveal>
              <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                {ui.aboutPage.chronicleTitle}
              </h3>
            </Reveal>
            <div className="mt-8">
              <YearList
                rows={chronicle.map((entry) => ({
                  label: entry.year,
                  text: pick(entry.text, l),
                }))}
              />
            </div>
          </div>

          <div className="mt-14 sm:mt-16">
            <Reveal>
              <p className="mx-auto max-w-4xl text-base leading-[1.75] text-muted sm:text-lg sm:leading-relaxed">
                {ui.history.closing}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* principles (light) */}
      <section
        data-surface="light"
        className="border-t border-line py-20 sm:py-28"
        style={{ background: "var(--surface)" }}
      >
        <Container>
          <div className="max-w-2xl">
            <Reveal>
              <p className={kicker}>{ui.aboutPage.principlesKicker}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                {ui.aboutPage.principlesTitle}
              </h2>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
            {principles.map((pr, i) => (
              <Reveal
                key={pr.title.en}
                delay={i * 0.08}
                className={i > 0 ? "md:border-l md:border-line md:pl-8" : "md:pr-8"}
              >
                <span className="block font-hero text-5xl font-bold leading-none text-gold-deep sm:text-6xl md:text-7xl">
                  {pr.letter}
                </span>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-ink">
                  {pick(pr.title, l)}
                </h3>
                <p className="mt-2 max-w-xs break-words leading-relaxed text-muted">
                  {pick(pr.body, l)}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-14 max-w-xl border-t border-line pt-8 text-base leading-relaxed text-muted">
              {ui.aboutPage.principlesLead}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* what we do */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <div className={`${frame} aspect-[4/3]`}>
                <Image
                  src="/initiatives/christmas-convoy.jpg"
                  alt={ui.aboutPage.whatWeDo.imageAlt}
                  fill
                  sizes="(max-width: 1023px) calc(100vw - 40px), 520px"
                  className="object-cover object-[50%_35%]"
                />
              </div>
            </Reveal>

            <div>
              <Reveal>
                <p className={kicker}>{ui.aboutPage.whatWeDo.kicker}</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 max-w-xl font-display text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">
                  {ui.aboutPage.whatWeDo.title}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
                  {ui.aboutPage.whatWeDo.body}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <ArrowLink href={`/${l}/projects/`}>{ui.nav.initiatives}</ArrowLink>
                  <ArrowLink href={`/${l}/events/`}>{ui.nav.events}</ArrowLink>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <JoinCta locale={l} />
    </>
  );
}
