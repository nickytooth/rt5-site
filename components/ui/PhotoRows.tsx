import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import type { Photo } from "@/lib/content/data";

/** Height a row aims for, and the tallest a photo may grow, in rem. */
const ROW_HEIGHT = 18;
const MAX_HEIGHT = 26.5;

/**
 * Photo gallery laid out in justified rows: every photo keeps its own shape
 * (nothing is cropped) and the photos in a row share one height.
 *
 * Each tile grows in proportion to its aspect ratio, which is what makes the
 * heights in a row come out equal. The cap keeps a short last row from
 * stretching its photos across the whole page.
 */
export function PhotoRows({ photos, alt }: { photos: Photo[]; alt: string }) {
  return (
    <div className="flex flex-wrap gap-3 sm:gap-4">
      {photos.map((photo, i) => {
        const ratio = photo.width / photo.height;
        return (
          <div
            key={photo.src}
            className="min-w-0"
            style={{
              flexGrow: ratio,
              flexBasis: `${ratio * ROW_HEIGHT}rem`,
              maxWidth: `${ratio * MAX_HEIGHT}rem`,
            }}
          >
            <Reveal delay={(i % 4) * 0.05}>
              <div
                className="relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface-2"
                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              >
                <Image
                  src={photo.src}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        );
      })}
    </div>
  );
}
