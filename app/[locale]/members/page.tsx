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
    { key: "founders", title: ui.members.founders, people: foundingMembers, cols: "sm:grid-cols-3" },
    { key: "board", title: ui.members.board, people: board, cols: "sm:grid-cols-3" },
    { key: "active", title: ui.members.active, people: members, cols: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" },
    { key: "old", title: ui.members.old, people: oldTablers, cols: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" },
  ];

  return (
    <>
      <PageHeader title={ui.members.title} lead={ui.members.lead} />
      <Container className="py-16 sm:py-20">
        <div className="flex flex-col gap-16">
          {groups.map((g) => (
            <div key={g.key}>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {g.title}
              </h2>
              <div className={`mt-8 grid gap-x-6 gap-y-9 ${g.cols}`}>
                {g.people.map((person, i) => (
                  <Reveal key={person.name} delay={(i % 5) * 0.05}>
                    <PersonCard person={person} locale={l} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
