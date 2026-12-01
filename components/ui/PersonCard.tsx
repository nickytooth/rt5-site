import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { hasProfile, type Person } from "@/lib/content/data";
import { getUI } from "@/lib/content/ui";
import { pick, type Locale } from "@/lib/i18n";

/** "Investor · since 2014": whichever of the two the member has filled in. */
export function personDetails(person: Person, locale: Locale): string {
  const ui = getUI(locale);
  return [
    person.profession && pick(person.profession, locale),
    person.joined && `${ui.members.since} ${person.joined}`,
  ]
    .filter(Boolean)
    .join(" · ");
}

export function PersonCard({
  person,
  locale,
}: {
  person: Person;
  locale: Locale;
}) {
  const ui = getUI(locale);
  const details = personDetails(person, locale);
  const status = person.founding
    ? [ui.members.founding, person.rip && ui.members.rip].filter(Boolean).join(" · ")
    : null;

  const card = (
    <figure>
      <Avatar
        name={person.name}
        photo={person.photo}
        className="transition-transform duration-300 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-1"
      />
      <figcaption className="mt-3.5">
        <p className="break-words text-base font-bold leading-tight tracking-tight text-ink">
          {person.name}
        </p>
        {person.role && (
          <p className="mt-0.5 text-sm font-medium text-gold-deep">
            {pick(person.role, locale)}
          </p>
        )}
        {person.nickname && (
          <p className="mt-0.5 break-words text-sm italic text-muted">
            {person.nickname}
          </p>
        )}
        {details && (
          <p className="mt-1 break-words text-xs font-medium text-faint">{details}</p>
        )}
        {status && (
          <p className="mt-1 text-[0.7rem] font-medium uppercase tracking-wide text-faint">
            {status}
          </p>
        )}
      </figcaption>
    </figure>
  );

  if (!hasProfile(person)) return card;

  return (
    <Link
      href={`/${locale}/members/${person.slug}/`}
      aria-label={`${ui.members.viewProfile} — ${person.name}`}
      className="group block"
    >
      {card}
    </Link>
  );
}
