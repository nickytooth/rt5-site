import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { getUI } from "@/lib/content/ui";
import type { Locale } from "@/lib/i18n";

/** Closing "want to be part of RT5?" band shared by the inner pages. */
export function JoinCta({ locale }: { locale: Locale }) {
  const ui = getUI(locale);

  return (
    <section
      data-surface="light"
      className="border-t border-line py-20 sm:py-28"
      style={{ background: "var(--surface)" }}
    >
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-4xl">
              {ui.contact.title}
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              {ui.aboutPage.cta.lead}
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={`/${locale}/contact/`} size="lg">
                {ui.aboutPage.cta.primary}
              </Button>
              <Button href={`/${locale}/members/`} variant="secondary" size="lg">
                {ui.nav.members}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
