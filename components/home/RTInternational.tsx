import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { getUI } from "@/lib/content/ui";
import type { Locale } from "@/lib/i18n";

export function RTInternational({ locale }: { locale: Locale }) {
  const ui = getUI(locale);

  return (
    <section
      data-surface="light"
      className="border-t border-line py-20 sm:py-28"
      style={{ background: "var(--surface)" }}
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div className="lg:-mt-6">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-surface-2 shadow-[0_24px_60px_-28px_oklch(0.2_0.02_70_/_0.35)]">
                <Image
                  src="/rti/fellowship.jpg"
                  alt={ui.rti.imageAlt}
                  fill
                  sizes="(max-width: 1023px) calc(100vw - 40px), 500px"
                  className="object-cover object-[58%_28%]"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-line pt-8 sm:gap-6">
                {ui.rti.facts.map((fact) => (
                  <div key={fact.label} className="min-w-0">
                    <span className="block truncate font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl md:text-3xl">
                      {fact.value}
                    </span>
                    <span className="mt-1 block text-[0.7rem] font-medium uppercase tracking-wide text-faint sm:text-xs">
                      {fact.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <Image
                  src="/rti/rti-rondel.png"
                  alt=""
                  aria-hidden="true"
                  width={44}
                  height={44}
                  className="h-9 w-9 shrink-0 sm:h-11 sm:w-11"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-gold-deep sm:tracking-[0.22em]">
                  {ui.rti.kicker}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="mt-5 max-w-xl font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-5xl">
                {ui.rti.title}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 max-w-xl space-y-4">
                <p className="text-lg leading-relaxed text-muted">{ui.rti.body}</p>
                <p className="text-base leading-relaxed text-muted">{ui.rti.detail}</p>
                <p className="text-base leading-relaxed text-muted">{ui.rti.practice}</p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 max-w-xl">
                <p className="text-base leading-relaxed text-muted">{ui.rti.closing}</p>
                <ArrowLink href={`/${locale}/about/`} className="mt-4">
                  {ui.rti.closingLink}
                </ArrowLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
