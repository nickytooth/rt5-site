"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getUI } from "@/lib/content/ui";
import { initiatives } from "@/lib/content/data";
import { pick, type Locale } from "@/lib/i18n";

/**
 * Draggable carousel of the club's causes. The track is moved with a motion
 * value (drag, arrow buttons and arrow keys all snap to the nearest card), so
 * it works the same with a mouse, touch and the keyboard.
 */
export function InitiativesTeaser({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const [maxDrag, setMaxDrag] = useState(0);
  const offsets = useRef<number[]>([]);
  const index = useRef(0);
  const dragged = useRef(false);

  /** Re-reads the card positions and keeps the current card in place. */
  function measure() {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    // Leading spacer: lines the first card up with the page container.
    if (spacerRef.current) {
      const width = Math.max(0, (viewport.clientWidth - 1200) / 2);
      spacerRef.current.style.width = `${width}px`;
    }

    const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-card]"));
    const trackLeft = track.getBoundingClientRect().left;
    const lefts = cards.map((card) => card.getBoundingClientRect().left - trackLeft);
    offsets.current = lefts;

    const style = getComputedStyle(viewport);
    const paddingLeft = parseFloat(style.paddingLeft) || 0;
    const paddingRight = parseFloat(style.paddingRight) || 0;
    const visible = viewport.clientWidth - paddingLeft - paddingRight;
    const max = Math.max(0, track.scrollWidth - visible);
    setMaxDrag(max);

    const current = lefts.length
      ? Math.max(0, Math.min(index.current, lefts.length - 1))
      : 0;
    index.current = current;
    x.set(lefts.length ? Math.max(-max, Math.min(-lefts[current], 0)) : 0);
  }

  function goTo(target: number) {
    const lefts = offsets.current;
    if (!lefts.length) return;
    const next = Math.max(0, Math.min(target, lefts.length - 1));
    const to = Math.max(-maxDrag, Math.min(-lefts[next], 0));
    index.current = next;
    if (reduce) x.set(to);
    else animate(x, to, { type: "spring", stiffness: 300, damping: 34, mass: 0.8 });
  }

  useEffect(() => {
    measure();
    const viewport = viewportRef.current;
    if (!viewport || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(viewport);
    return () => observer.disconnect();
    // `measure` only touches refs and stable setters; run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onDragEnd(_: unknown, info: PanInfo) {
    trackRef.current?.classList.remove("cursor-grabbing");
    const lefts = offsets.current;
    if (!lefts.length) return;

    // Nearest card to where the track was released…
    const position = -x.get();
    let nearest = 0;
    let best = Infinity;
    lefts.forEach((left, i) => {
      const distance = Math.abs(left - position);
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });

    // …or the next one in the drag direction after a decisive swipe.
    const step =
      lefts.length > 1 ? lefts[1] - lefts[0] : (viewportRef.current?.clientWidth ?? 300);
    const direction = info.offset.x < 0 ? 1 : info.offset.x > 0 ? -1 : 0;
    if (
      direction !== 0 &&
      (Math.abs(info.velocity.x) > 0.45 || Math.abs(info.offset.x) > 0.25 * step)
    ) {
      const candidate = nearest + direction;
      if (candidate >= 0 && candidate < lefts.length) nearest = candidate;
    }
    goTo(nearest);
  }

  return (
    <section data-surface="light" className="overflow-hidden py-20 sm:py-28">
      <Container>
        <div className="flex items-end justify-between gap-4 sm:gap-6">
          <Reveal>
            <h2 className="max-w-xl break-words font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-5xl">
              {ui.initiativesHome.title}
            </h2>
          </Reveal>
          <div className="hidden shrink-0 gap-3 sm:flex">
            <ArrowBtn dir="prev" onClick={() => goTo(index.current - 1)} />
            <ArrowBtn dir="next" onClick={() => goTo(index.current + 1)} />
          </div>
        </div>
      </Container>

      <div
        ref={viewportRef}
        role="region"
        aria-label={ui.initiativesHome.title}
        tabIndex={0}
        className="mt-10 overflow-hidden px-5 sm:px-8"
        onPointerDownCapture={() => {
          dragged.current = false;
        }}
        // A drag must not count as a click on the card underneath.
        onClickCapture={(e) => {
          if (dragged.current) {
            e.preventDefault();
            e.stopPropagation();
            dragged.current = false;
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goTo(index.current + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            goTo(index.current - 1);
          }
        }}
      >
        <motion.div
          ref={trackRef}
          className="flex cursor-grab gap-6"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -maxDrag, right: 0 }}
          dragElastic={0.06}
          dragMomentum={false}
          onDragStart={() => {
            dragged.current = true;
            trackRef.current?.classList.add("cursor-grabbing");
          }}
          onDragEnd={onDragEnd}
        >
          <div ref={spacerRef} aria-hidden className="hidden shrink-0 lg:block" />
          {initiatives.map((it) => (
            <Link
              key={it.slug}
              data-card
              href={`/${locale}/projects/${it.slug}/`}
              draggable={false}
              className="group relative aspect-[16/11] w-[86%] shrink-0 overflow-hidden rounded-[var(--radius-lg)] sm:w-[62%] lg:w-[46%]"
            >
              <Image
                src={it.cover}
                alt={pick(it.name, locale)}
                fill
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 62vw, 560px"
                className="object-cover transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:scale-[1.04]"
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, oklch(0.10 0.006 70 / 0.15) 0%, transparent 30%, oklch(0.10 0.006 70 / 0.9) 100%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <h3 className="break-words font-display text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl md:text-3xl">
                  {pick(it.name, locale)}
                </h3>
                <p className="mt-2 max-w-md break-words text-sm leading-relaxed text-white/75">
                  {pick(it.blurb, locale)}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold sm:mt-4">
                  {ui.initiativesHome.learnMore}
                  <ArrowUpRight
                    size={16}
                    weight="bold"
                    className="transition-transform duration-200 [transition-timing-function:var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </Link>
          ))}
          <div aria-hidden className="w-2 shrink-0 sm:w-5" />
        </motion.div>
      </div>
    </section>
  );
}

function ArrowBtn({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous" : "Next"}
      className="grid h-12 w-12 place-items-center rounded-full border border-line-strong text-ink transition-[transform,border-color,background-color] duration-150 [transition-timing-function:var(--ease-out)] hover:border-gold hover:bg-surface-2 active:scale-95"
    >
      {dir === "prev" ? (
        <ArrowLeft size={20} weight="bold" />
      ) : (
        <ArrowRight size={20} weight="bold" />
      )}
    </button>
  );
}
