import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { MembersCarousel } from "@/components/home/MembersCarousel";
import { InitiativesTeaser } from "@/components/home/InitiativesTeaser";
import { Club41 } from "@/components/home/Club41";
import { RTInternational } from "@/components/home/RTInternational";
import { ContactSection } from "@/components/home/ContactSection";
import { isLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;

  return (
    <>
      <Hero locale={l} />
      <About locale={l} />
      <MembersCarousel locale={l} />
      <InitiativesTeaser locale={l} />
      <Club41 locale={l} />
      <RTInternational locale={l} />
      <ContactSection locale={l} />
    </>
  );
}
