import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { getUI } from "@/lib/content/ui";
import { initiatives } from "@/lib/content/data";
import { isLocale, pick, type Locale } from "@/lib/i18n";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const ui = getUI(l);

  return (
    <>
      <PageHeader title={ui.initiatives.title} lead={ui.initiatives.lead} />
      <Container className="py-16 sm:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {initiatives.map((it, i) => (
            <Reveal key={it.slug} delay={i * 0.08}>
              <Link
                href={`/${l}/projects/${it.slug}/`}
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface transition-[transform,border-color] duration-300 [transition-timing-function:var(--ease-out)] hover:-translate-y-1 hover:border-gold/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={it.cover}
                    alt={pick(it.name, l)}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl font-bold leading-tight tracking-tight">
                    {pick(it.name, l)}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {pick(it.body, l)}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-deep">
                    {ui.initiativesHome.learnMore}
                    <ArrowRight
                      size={16}
                      weight="bold"
                      className="transition-transform duration-200 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
