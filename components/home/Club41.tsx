import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { getUI } from "@/lib/content/ui";
import type { Locale } from "@/lib/i18n";

export function Club41({ locale }: { locale: Locale }) {
  const ui = getUI(locale);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <div
            data-surface="light"
            className="grid items-center gap-10 rounded-[var(--radius-lg)] border border-line-strong bg-surface px-6 py-12 sm:px-14 sm:py-16 lg:grid-cols-[1.5fr_auto] lg:gap-16"
          >
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl md:text-5xl">
                {ui.club41.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">{ui.club41.body}</p>
              <div className="mt-8">
                <Button href={`/${locale}/club-41/`}>
                  {ui.club41.link}
                  <ArrowRight size={18} weight="bold" />
                </Button>
              </div>
            </div>

            <div className="justify-self-center lg:justify-self-end">
              <Image
                src="/brand/club41.png"
                alt="Club 41 Varna"
                width={240}
                height={240}
                className="h-40 w-40 sm:h-52 sm:w-52 lg:h-60 lg:w-60"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
