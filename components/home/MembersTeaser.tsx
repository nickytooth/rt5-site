import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { getUI } from "@/lib/content/ui";
import { board } from "@/lib/content/data";
import { pick, type Locale } from "@/lib/i18n";

export function MembersTeaser({ locale }: { locale: Locale }) {
  const ui = getUI(locale);

  return (
    <section className="border-t border-line py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                {ui.membersHome.title}
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
                {ui.membersHome.lead}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Button href={`/${locale}/members/`} variant="secondary">
              {ui.membersHome.seeAll}
              <ArrowRight size={18} weight="bold" />
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {board.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.08}>
              <figure className="group">
                <Avatar
                  name={person.name}
                  photo={person.photo}
                  className="transition-transform duration-300 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-1"
                />
                <figcaption className="mt-4">
                  <p className="text-lg font-bold tracking-tight">{person.name}</p>
                  {person.role && (
                    <p className="mt-0.5 text-sm font-medium text-gold-deep">
                      {pick(person.role, locale)}
                    </p>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
