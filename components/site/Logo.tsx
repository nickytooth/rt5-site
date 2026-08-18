import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * The RT5 Varna emblem (round-table wheel). Transparent PNG, reads on dark.
 * `imgClassName` controls the size; `withText` adds the wordmark beside it.
 */
export function Logo({
  className,
  imgClassName,
  withText = false,
}: {
  className?: string;
  imgClassName?: string;
  withText?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src="/brand/logo-300.png"
        alt="Round Table 5 Varna"
        width={80}
        height={80}
        priority
        className={cn("h-12 w-12", imgClassName)}
      />
      {withText && (
        <span className="font-hero text-xl font-bold uppercase leading-none tracking-tight text-white">
          RT5 Varna
        </span>
      )}
    </span>
  );
}
