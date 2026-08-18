import { notFound } from "next/navigation";
import { CalendarBlank } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { getUI } from "@/lib/content/ui";
import { events } from "@/lib/content/data";
import { isLocale, pick, type Locale } from "@/lib/i18n";

function formatDate(date: string, locale: Locale): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return new Intl.DateTimeFormat(locale === "bg" ? "bg-BG" : "en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(date));
  }
  return date;
}

export default async function EventsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const ui = getUI(l);

  const upcoming = events.filter((e) => e.upcoming);
  const past = events.filter((e) => !e.upcoming);

  return (
    <>
      <PageHeader title={ui.events.title} lead={ui.events.lead} />
      <Container className="py-16 sm:py-20">
        <div className="flex flex-col gap-14">
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {ui.events.upcoming}
            </h2>
            {upcoming.length === 0 ? (
              <div className="mt-6 flex items-center gap-3 rounded-[var(--radius-lg)] border border-dashed border-line-strong bg-surface px-6 py-8 text-muted">
                <CalendarBlank size={22} />
                <p>{ui.events.none}</p>
              </div>
            ) : (
              <EventGrid list={upcoming} locale={l} />
            )}
          </section>

          <section>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {ui.events.past}
            </h2>
            <EventGrid list={past} locale={l} />
          </section>
        </div>
      </Container>
    </>
  );
}

function EventGrid({
  list,
  locale,
}: {
  list: typeof events;
  locale: Locale;
}) {
  return (
    <div className="mt-6 grid gap-5 sm:grid-cols-2">
      {list.map((e, i) => (
        <Reveal key={e.title.en + i} delay={(i % 2) * 0.06}>
          <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-line bg-surface p-6">
            <span className="text-sm font-semibold text-gold-deep">
              {formatDate(e.date, locale)}
            </span>
            <h3 className="mt-2 text-lg font-bold leading-tight tracking-tight">
              {pick(e.title, locale)}
            </h3>
            {e.blurb && (
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {pick(e.blurb, locale)}
              </p>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
