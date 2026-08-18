import { Avatar } from "@/components/ui/Avatar";
import type { Person } from "@/lib/content/data";
import { pick, type Locale } from "@/lib/i18n";

export function PersonCard({
  person,
  locale,
}: {
  person: Person;
  locale: Locale;
}) {
  return (
    <figure className="group">
      <Avatar
        name={person.name}
        photo={person.photo}
        className="transition-transform duration-300 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-1"
      />
      <figcaption className="mt-3.5">
        <p className="text-base font-bold leading-tight tracking-tight text-ink">
          {person.name}
        </p>
        {person.role && (
          <p className="mt-0.5 text-sm font-medium text-gold-deep">
            {pick(person.role, locale)}
          </p>
        )}
        {person.tags && (
          <p className="mt-1 text-[0.7rem] font-medium uppercase tracking-wide text-faint">
            {person.tags.join(" · ")}
          </p>
        )}
      </figcaption>
    </figure>
  );
}
