"use client";

import { useRef } from "react";
import Image from "next/image";
import { useInView } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Monogram } from "@/components/ui/Monogram";
import { getUI } from "@/lib/content/ui";
import { allMembers, type Person } from "@/lib/content/data";
import { pick, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";

export function MembersCarousel({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const people = allMembers;
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(trackRef, { amount: 0.15 });

  return (
    <section className="overflow-hidden py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            {ui.nav.members}
          </h2>
        </Reveal>
      </Container>

      {/* auto-scrolling track (pauses on hover) */}
      <div
        ref={trackRef}
        className="relative mt-12 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
      >
        <div className={cn("marquee-members flex w-max gap-5", inView && "is-running")}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-5" aria-hidden={dup === 1}>
              {people.map((person) => (
                <MemberCard key={`${dup}-${person.name}`} person={person} locale={locale} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <Container>
        <div className="mt-12 flex justify-center">
          <Button href={`/${locale}/members/`} variant="secondary" size="lg">
            {ui.membersHome.seeAll}
            <ArrowRight size={18} weight="bold" />
          </Button>
        </div>
      </Container>
    </section>
  );
}

function MemberCard({ person, locale }: { person: Person; locale: Locale }) {
  return (
    <figure className="w-[220px] shrink-0 sm:w-[260px]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] border border-line-strong">
        {person.photo ? (
          <Image
            src={person.photo}
            alt={person.name}
            fill
            sizes="260px"
            className="object-cover"
          />
        ) : (
          <Monogram name={person.name} className="h-full w-full" />
        )}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, oklch(0.10 0.006 70 / 0.9) 0%, transparent 45%)",
          }}
        />
        <figcaption className="absolute inset-x-0 bottom-0 p-4">
          <p className="text-base font-bold leading-tight text-white">{person.name}</p>
          {person.role && (
            <p className="mt-0.5 text-sm font-medium text-gold">{pick(person.role, locale)}</p>
          )}
          {person.tags && (
            <p className="mt-1 text-[0.68rem] font-medium uppercase tracking-wide text-white/55">
              {person.tags.join(" · ")}
            </p>
          )}
        </figcaption>
      </div>
    </figure>
  );
}
