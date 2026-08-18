import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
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
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-surface-2 shadow-[0_24px_60px_-28px_oklch(0.2_0.02_70_/_0.35)]">
              <Image
                src="/rti/fellowship.jpg"
                alt={ui.rti.imageAlt}
                fill
                sizes="(max-width: 1023px) calc(100vw - 40px), 610px"
                className="object-cover object-[54%_center]"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <Image
                  src="/rti/rti-rondel.png"
                  alt=""
                  aria-hidden="true"
                  width={44}
                  height={44}
                  className="h-11 w-11"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
                  {ui.rti.kicker}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-5xl">
                {ui.rti.title}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-muted">
                <p>{ui.rti.body}</p>
                <p>{ui.rti.detail}</p>
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-7 border-t border-line-strong pt-8 sm:grid-cols-2">
              {ui.rti.facts.map((fact, i) => (
                <Reveal
                  key={fact.label}
                  delay={0.12 + i * 0.05}
                  className={i === 2 ? "sm:col-span-2" : undefined}
                >
                  <dl>
                    <dt className="text-sm font-semibold text-muted">{fact.label}</dt>
                    <dd
                      className={
                        i === 2
                          ? "mt-2 font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl"
                          : "mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
                      }
                    >
                      {fact.value}
                    </dd>
                  </dl>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
