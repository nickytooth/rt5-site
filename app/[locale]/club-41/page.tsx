import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { PersonCard } from "@/components/ui/PersonCard";
import { JoinCta } from "@/components/site/JoinCta";
import { getUI } from "@/lib/content/ui";
import { club41Founders, club41Roster, memberBySlug } from "@/lib/content/data";
import { isLocale, pick, type Locale } from "@/lib/i18n";

const kicker = "text-xs font-semibold uppercase tracking-[0.24em] text-gold-deep";

export default async function Club41Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const ui = getUI(l);
  const page = ui.club41Page;

  return (
    <>
      <PageHeader title={ui.club41.title} lead={ui.club41.body} />

      {/* what Club 41 Varna is (light) */}
      <section
        data-surface="light"
        className="border-t border-line py-20 sm:py-28"
        style={{ background: "var(--surface)" }}
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <Reveal>
                <div className="flex items-center gap-3">
                  <Image
                    src="/brand/club41.png"
                    alt=""
                    aria-hidden="true"
                    width={36}
                    height={36}
                    className="h-9 w-9"
                  />
                  <p className={kicker}>{ui.nav.club41}</p>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 max-w-xl font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-[2.9rem]">
                  {page.intro.title}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                  {page.intro.lead}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                  {page.intro.body}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-surface-2 shadow-[0_24px_60px_-28px_oklch(0.2_0.02_70_/_0.35)]">
                <Image
                  src="/photos/club-41.jpg"
                  alt={page.intro.imageAlt}
                  fill
                  sizes="(max-width: 1023px) calc(100vw - 40px), 520px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* how the club came to be, and who chartered it */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <Reveal>
                <p className={kicker}>{page.history.kicker}</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {page.history.title}
                </h2>
              </Reveal>
              <div className="mt-6 max-w-xl space-y-5">
                {page.history.paragraphs.map((paragraph, i) => (
                  <Reveal key={i} delay={0.1 + i * 0.05}>
                    <p className="text-base leading-[1.75] text-muted">{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-wide text-faint">
                  {page.history.foundersTitle}
                </p>
              </Reveal>
              <ul className="mt-6 flex flex-col gap-4 border-l border-line pl-6">
                {club41Founders.map((seat, i) => (
                  <Reveal
                    key={seat.slug}
                    as="li"
                    delay={i * 0.05}
                    className="break-words leading-relaxed text-ink"
                  >
                    <span className="font-semibold">{memberBySlug(seat.slug).name}</span>
                    <span className="text-muted"> · {pick(seat.role, l)}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* the club today (light) */}
      <section
        data-surface="light"
        className="border-t border-line py-20 sm:py-28"
        style={{ background: "var(--surface)" }}
      >
        <Container>
          <div className="max-w-2xl">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                {page.today.title}
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-5 text-lg leading-relaxed text-muted">{page.today.lead}</p>
            </Reveal>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-4">
            {club41Roster.map((seat, i) => (
              <Reveal key={seat.slug} delay={(i % 4) * 0.05}>
                {/* the card shows the seat in Club 41, not the RT5 board role */}
                <PersonCard
                  person={{ ...memberBySlug(seat.slug), role: seat.role }}
                  locale={l}
                />
              </Reveal>
            ))}
          </div>
          <Reveal>
            <ArrowLink href={`/${l}/members/`} className="mt-12">
              {ui.membersHome.seeAll}
            </ArrowLink>
          </Reveal>
        </Container>
      </section>

      {/* club life */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {page.life.title}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
            {page.life.items.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 0.08}
                className={i > 0 ? "md:border-l md:border-line md:px-8" : "md:pr-8"}
              >
                <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
                <p className="mt-3 break-words leading-relaxed text-muted">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <JoinCta locale={l} />
    </>
  );
}
