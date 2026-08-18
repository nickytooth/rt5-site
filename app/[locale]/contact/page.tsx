import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactSection } from "@/components/home/ContactSection";
import { getUI } from "@/lib/content/ui";
import { isLocale, type Locale } from "@/lib/i18n";

export default async function ContactPage({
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
      <PageHeader title={ui.nav.contact} />
      <ContactSection locale={l} />
    </>
  );
}
