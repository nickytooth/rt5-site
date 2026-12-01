import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { PersonCard } from "@/components/ui/PersonCard";
import { getUI } from "@/lib/content/ui";
import { foundingMembers, board, members, oldTablers } from "@/lib/content/data";
import { isLocale, type Locale } from "@/lib/i18n";

export default async function MembersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const ui = getUI(l);

  const groups = [
    { key: "founders", title: ui.members.founders, people: foundingMembers },
    { key: "board", title: ui.members.board, people: board },
    { key: "active", title: ui.members.active, people: members },
    { key: "old", title: ui.members.old, people: oldTablers },
  ];

  return (
    <>
      <PageHeader title={ui.members.title} lead={ui.members.lead} />
      <section
        data-surface="light"
        className="border-t border-line py-16 sm:py-20"
        style={{ background: "var(--surface)" }}
      >
        <Container>
          <div className="flex flex-col gap-14 sm:gap-20">
            {groups.map((g, gi) => (
              <div
                key={g.key}
                className={gi > 0 ? "border-t border-line pt-10 sm:pt-12" : undefined}
              >
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  {g.title}
                </h2>
                <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {g.people.map((person, i) => (
                    <Reveal key={person.slug} delay={(i % 5) * 0.05}>
                      <PersonCard person={person} locale={l} />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
