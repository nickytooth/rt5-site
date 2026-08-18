import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getUI } from "@/lib/content/ui";
import { initiatives } from "@/lib/content/data";
import { isLocale, locales, pick, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    initiatives.map((it) => ({ locale, slug: it.slug })),
  );
}

export const dynamicParams = false;

export default async function InitiativePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const ui = getUI(l);
  const initiative = initiatives.find((it) => it.slug === slug);
  if (!initiative) notFound();

  return (
    <article>
      <section className="relative h-[42vh] min-h-[320px] w-full overflow-hidden border-b border-line">
        <Image
          src={initiative.cover}
          alt={pick(initiative.name, l)}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.12 0.006 70 / 0.35) 0%, oklch(0.12 0.006 70 / 0.85) 100%)",
          }}
        />
        <Container className="absolute inset-x-0 bottom-0 pb-8">
          <Link
            href={`/${l}/projects/`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white"
          >
            <ArrowLeft size={16} weight="bold" />
            {ui.initiatives.backToAll}
          </Link>
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl">
            {pick(initiative.name, l)}
          </h1>
        </Container>
      </section>

      <Container className="py-14 sm:py-16">
        <p className="max-w-2xl text-lg leading-relaxed text-muted">
          {pick(initiative.body, l)}
        </p>

        <div className="mt-14 flex flex-col gap-16">
          {initiative.years.map((yr) => (
            <div key={yr.year}>
              <div className="flex items-baseline gap-4">
                <h2 className="text-3xl font-extrabold tracking-tight text-gold-deep">
                  {yr.year}
                </h2>
                {yr.note && (
                  <p className="text-sm font-medium text-muted">{pick(yr.note, l)}</p>
                )}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {yr.photos.map((src, i) => (
                  <Reveal key={src + i} delay={(i % 4) * 0.05}>
                    <div className="relative aspect-square overflow-hidden rounded-[var(--radius-card)] border border-line">
                      <Image
                        src={src}
                        alt={`${pick(initiative.name, l)} ${yr.year}`}
                        fill
                        sizes="(max-width: 640px) 50vw, 300px"
                        className="object-cover transition-transform duration-500 [transition-timing-function:var(--ease-out)] hover:scale-[1.05]"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </article>
  );
}
