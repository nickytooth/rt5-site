import { Reveal } from "@/components/ui/Reveal";

/**
 * Year-by-year list: the year (or edition) on the left, what happened on the
 * right. Used for the club chronicle and for the story of each initiative.
 */
export function YearList({
  rows,
}: {
  rows: { label: string; text: string }[];
}) {
  return (
    <dl className="border-t border-line">
      {rows.map((row, i) => (
        <Reveal
          key={row.label}
          delay={(i % 4) * 0.04}
          className="grid gap-x-10 gap-y-2 border-b border-line py-6 sm:grid-cols-[11rem_1fr] sm:py-7"
        >
          <dt className="font-hero text-xl font-bold tracking-tight text-gold-deep sm:text-2xl">
            {row.label}
          </dt>
          <dd className="max-w-3xl break-words leading-[1.75] text-muted">{row.text}</dd>
        </Reveal>
      ))}
    </dl>
  );
}
