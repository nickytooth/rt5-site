import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getUI } from "@/lib/content/ui";
import { milestones } from "@/lib/content/data";
import { pick, type Locale } from "@/lib/i18n";

export function History({ locale }: { locale: Locale }) {
  const ui = getUI(locale);

  return (
    <section id="history" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                {ui.history.title}
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                {ui.history.lead}
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <blockquote className="mt-10 border-l-2 border-gold pl-5">
                <p className="text-xl font-semibold italic leading-snug text-ink">
                  {ui.history.slogan}
                </p>
              </blockquote>
            </Reveal>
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
                  <p className="text-2xl font-extrabold tracking-tight text-gold-deep">
                    {m.year}
                  </p>
                  <p className="mt-2 max-w-sm text-base leading-relaxed text-muted">
                    {pick(m.title, locale)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
