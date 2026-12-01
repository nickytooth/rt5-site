import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Monogram } from "@/components/ui/Monogram";
import { Reveal } from "@/components/ui/Reveal";
import { personDetails } from "@/components/ui/PersonCard";
import { getUI } from "@/lib/content/ui";
import { allMembers, hasProfile } from "@/lib/content/data";
import { isLocale, locales, pick, type Locale } from "@/lib/i18n";

type Params = Promise<{ locale: string; slug: string }>;

const kicker = "text-xs font-semibold uppercase tracking-[0.24em] text-gold-deep";

// Only members who have filled in a profile get a page of their own.
const profiles = allMembers.filter(hasProfile);

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    profiles.map((person) => ({ locale, slug: person.slug })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const person = profiles.find((p) => p.slug === slug);
  if (!person || !isLocale(locale)) return {};
  return {
    title: person.name,
    description: person.profession ? pick(person.profession, locale) : undefined,
  };
}

export default async function MemberPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const ui = getUI(l);
  const person = profiles.find((p) => p.slug === slug);
  if (!person) notFound();

  const label = person.founding
    ? ui.members.founding
    : person.role
      ? pick(person.role, l)
      : null;
  const details = personDetails(person, l);
  const positions = person.boardPositions ?? [];

  return (
    <article>
      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <Link
              href={`/${l}/members/`}
              className="-m-2.5 inline-flex min-h-11 items-center gap-1.5 p-2.5 text-sm font-semibold text-muted hover:text-ink"
            >
              <ArrowLeft size={16} weight="bold" />
              {ui.members.backToAll}
            </Link>
          </Reveal>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-surface-2 shadow-[0_24px_60px_-28px_oklch(0.2_0.02_70_/_0.35)]">
                {person.photo ? (
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    priority
                    sizes="(max-width: 1023px) calc(100vw - 40px), 480px"
                    className="object-cover"
                  />
                ) : (
                  <Monogram name={person.name} className="h-full w-full" />
                )}
              </div>
            </Reveal>

            <div>
              {label && (
                <Reveal>
                  <p className={kicker}>{label}</p>
                </Reveal>
              )}
              <Reveal delay={0.05}>
                <h1 className="mt-4 text-balance break-words font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
                  {person.name}
                </h1>
              </Reveal>
              {person.nickname && (
                <Reveal delay={0.1}>
                  <p className="mt-3 break-words text-lg italic text-muted">
                    {person.nickname}
                  </p>
                </Reveal>
              )}
              {details && (
                <Reveal delay={0.15}>
                  <p className="mt-5 max-w-md break-words text-base leading-relaxed text-muted">
                    {details}
                  </p>
                </Reveal>
              )}
            </div>
          </div>
        </Container>
      </section>

      {(positions.length > 0 || person.memory) && (
        <section
          data-surface="light"
          className="border-t border-line py-14 sm:py-16"
          style={{ background: "var(--surface)" }}
        >
          <Container>
            <div
              className={
                positions.length > 0 ? "grid gap-12 lg:grid-cols-2 lg:gap-16" : "max-w-2xl"
              }
            >
              {positions.length > 0 && (
                <div>
                  <Reveal>
                    <p className={kicker}>{ui.members.boardHistory}</p>
                  </Reveal>
                  <ul className="mt-6 flex flex-col gap-4 border-l border-line pl-6">
                    {positions.map((position, i) => (
                      <Reveal
                        key={i}
                        as="li"
                        delay={i * 0.05}
                        className="break-words leading-relaxed text-ink"
                      >
                        <span className="font-semibold">{pick(position.role, l)}</span>
                        {position.years && (
                          <span className="text-muted"> · {position.years}</span>
                        )}
                      </Reveal>
                    ))}
                  </ul>
                </div>
              )}

              {person.memory && (
                <div>
                  <Reveal>
                    <p className={kicker}>{ui.members.memory}</p>
                  </Reveal>
                  <Reveal delay={0.06}>
                    <p className="mt-6 max-w-xl break-words text-lg leading-relaxed text-muted">
                      {pick(person.memory, l)}
                    </p>
                  </Reveal>
                </div>
              )}
            </div>
          </Container>
        </section>
      )}
    </article>
  );
}
