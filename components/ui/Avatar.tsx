import Image from "next/image";
import { Monogram } from "@/components/ui/Monogram";
import { cn } from "@/lib/cn";

export function Avatar({
  name,
  photo,
  className,
}: {
  name: string;
  photo?: string | null;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-square w-full overflow-hidden rounded-[var(--radius-card)]",
        className,
      )}
    >
      {photo ? (
        <Image
          src={photo}
          alt={name}
          fill
          sizes="(max-width: 768px) 50vw, 300px"
          className="object-cover"
        />
      ) : (
        <Monogram name={name} className="h-full w-full rounded-[inherit]" />
      )}
    </div>
  );
}
