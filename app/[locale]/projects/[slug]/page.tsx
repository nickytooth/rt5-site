import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoRows } from "@/components/ui/PhotoRows";
import { YearList } from "@/components/ui/YearList";
import { getUI } from "@/lib/content/ui";
import { initiatives } from "@/lib/content/data";
import { initiativeStories } from "@/lib/content/initiatives";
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
  const story = initiativeStories[initiative.slug] ?? [];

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
            className="-m-2.5 inline-flex min-h-11 items-center gap-1.5 p-2.5 text-sm font-semibold text-white/80 hover:text-white"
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

        {/* the long-form story: text sections and year-by-year lists */}
        {story.length > 0 && (
          <div className="mt-12 flex flex-col gap-14 border-t border-line pt-12">
            {story.map((block, i) => (
              <section key={i}>
                {block.heading && (
                  <Reveal>
                    <h2 className="max-w-3xl font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                      {pick(block.heading, l)}
                    </h2>
                  </Reveal>
                )}
                {block.type === "text" ? (
                  <div className={block.heading ? "mt-6 space-y-5" : "space-y-5"}>
                    {block.paragraphs.map((paragraph, j) => (
                      <Reveal key={j} delay={j * 0.05}>
                        <p className="max-w-3xl leading-[1.75] text-muted">
                          {pick(paragraph, l)}
                        </p>
                      </Reveal>
                    ))}
                  </div>
                ) : (
                  <div className="mt-8">
                    <YearList
                      rows={block.rows.map((row) => ({
                        label: pick(row.label, l),
                        text: pick(row.text, l),
                      }))}
                    />
                    {block.note && (
                      <Reveal>
                        <p className="mt-6 max-w-3xl leading-relaxed text-muted">
                          {pick(block.note, l)}
                        </p>
                      </Reveal>
                    )}
                  </div>
                )}
              </section>
            ))}
          </div>
        )}

        <h2 className="mt-14 border-t border-line pt-12 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
          {ui.initiatives.gallery}
        </h2>
        <div className="mt-8 flex flex-col gap-12">
          {initiative.years.map((yr) => (
            <div key={yr.year}>
              <div className="flex items-baseline gap-4">
                <h3 className="text-2xl font-extrabold tracking-tight text-gold-deep">
                  {yr.year}
                </h3>
                {yr.note && (
                  <p className="text-sm font-medium text-muted">{pick(yr.note, l)}</p>
                )}
              </div>
              <div className="mt-6">
                <PhotoRows
                  photos={yr.photos}
                  alt={`${pick(initiative.name, l)} ${yr.year}`}
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </article>
  );
}
