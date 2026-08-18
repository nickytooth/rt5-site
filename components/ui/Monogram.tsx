import { cn } from "@/lib/cn";

/** Initials from a full name, e.g. "Ivan Kurtlakov" -> "IK". */
function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

/**
 * Branded placeholder avatar used until real portraits are provided.
 * Deterministic per name so a member always gets the same tone.
 */
export function Monogram({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const seed = name.charCodeAt(0) + name.length;
  const rotate = (seed % 10) - 5;

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-surface-2 [container-type:inline-size]",
        className,
      )}
      aria-hidden
    >
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          background:
            "radial-gradient(120% 120% at 30% 0%, var(--gold) 0%, transparent 60%)",
        }}
      />
      <span
        className="relative font-extrabold tracking-tight text-gold-deep"
        style={{
          fontSize: "clamp(0.9rem, 34cqw, 3rem)",
          transform: `rotate(${rotate}deg)`,
        }}
      >
        {initials(name)}
      </span>
    </div>
  );
}
