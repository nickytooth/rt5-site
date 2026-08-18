import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { getUI } from "@/lib/content/ui";
import { isLocale, type Locale } from "@/lib/i18n";

const extra: Record<Locale, string[]> = {
  bg: [
    "Клуб 41 е естественото продължение на Round Table. Когато табълър навърши 40, той се присъединява към кръга на бившите членове, за да запази приятелствата и духа на клуба.",
    "Charter Club 41 Varna беше учреден през 2024 г., заедно с 10-годишнината на RT5. Клубът продължава да подкрепя каузите и да събира поколенията табълъри на едно място.",
  ],
  en: [
    "Club 41 is the natural continuation of Round Table. When a Tabler turns 40, he joins the circle of alumni to keep the friendships and the spirit of the club alive.",
    "Charter Club 41 Varna was founded in 2024, alongside the 10th anniversary of RT5. The club keeps supporting the causes and brings generations of Tablers together.",
  ],
};

export default async function Club41Page({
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
      <PageHeader title={ui.club41.title} />
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Reveal>
              <p className="text-xl font-semibold leading-snug text-ink">
                {ui.club41.body}
              </p>
            </Reveal>
            {extra[l].map((para, i) => (
              <Reveal key={i} delay={0.06 + i * 0.05}>
                <p className="max-w-2xl text-base leading-relaxed text-muted">
                  {para}
                </p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className="mt-2">
                <Button href={`/${l}/contact/`}>{ui.nav.contact}</Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-surface">
              <span className="text-[9rem] font-black leading-none text-gold-deep/90 sm:text-[12rem]">
                41
              </span>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(70% 70% at 50% 20%, oklch(0.81 0.128 84 / 0.12), transparent 65%)",
                }}
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </>
  );
}
