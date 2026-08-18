import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { getUI } from "@/lib/content/ui";
import { principles, milestones, rtiStats } from "@/lib/content/data";
import { isLocale, pick, type Locale } from "@/lib/i18n";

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

      {/* welcome */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">
                {ui.about.title}
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="text-lg leading-relaxed text-muted">{ui.about.body}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* principles (light) */}
      <section data-surface="light" className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              {ui.rti.principlesTitle}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-0">
            {principles.map((pr, i) => (
              <Reveal
                key={pr.title.en}
                delay={i * 0.08}
                className={i > 0 ? "sm:border-l sm:border-line sm:pl-8" : "sm:pr-8"}
              >
                <span className="block font-hero text-6xl font-bold leading-none text-gold-deep md:text-7xl">
                  {pr.letter}
                </span>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-ink">
                  {pick(pr.title, l)}
                </h3>
                <p className="mt-2 max-w-xs leading-relaxed text-muted">{pick(pr.body, l)}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* history + RTI */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <Reveal>
                <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {ui.rti.title}
                </h2>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="mt-6 text-lg leading-relaxed text-muted">{ui.rti.body}</p>
              </Reveal>
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
                {rtiStats.map((s, i) => (
                  <Reveal key={s.label.en} delay={i * 0.06}>
                    <span className="block text-3xl font-extrabold tracking-tight sm:text-4xl">
                      {s.value}
                    </span>
                    <span className="mt-1 block text-xs font-medium uppercase tracking-wide text-faint">
                      {pick(s.label, l)}
                    </span>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="relative flex flex-col gap-8 border-l border-line pl-8">
              {milestones.map((m, i) => (
                <Reveal key={m.year} delay={i * 0.08}>
                  <div className="relative">
                    <span
                      aria-hidden
                      className="absolute -left-[38px] top-1 grid h-4 w-4 place-items-center rounded-full border-2 border-gold bg-bg"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    </span>
                    <p className="font-hero text-2xl font-bold tracking-tight text-gold-deep">
                      {m.year}
                    </p>
                    <p className="mt-2 max-w-sm leading-relaxed text-muted">
                      {pick(m.title, l)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
