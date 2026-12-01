import { Reveal } from "@/components/ui/Reveal";
import type { Milestone } from "@/lib/content/data";
import { pick, type Locale } from "@/lib/i18n";

/** Vertical "key moments" line: a gold dot, the year and one sentence each. */
export function Timeline({
  items,
  locale,
}: {
  items: Milestone[];
  locale: Locale;
}) {
  return (
    <div className="relative flex flex-col gap-8 border-l border-line pl-8">
      {items.map((m, i) => (
        <Reveal key={m.year} delay={i * 0.08}>
          <div className="relative">
            <span
              aria-hidden
              className="absolute -left-[34px] top-1 grid h-4 w-4 place-items-center rounded-full border-2 border-gold bg-bg"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            </span>
            <p className="font-hero text-2xl font-bold tracking-tight text-gold-deep">
              {m.year}
            </p>
            <p className="mt-2 max-w-sm break-words leading-relaxed text-muted">
              {pick(m.title, locale)}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
