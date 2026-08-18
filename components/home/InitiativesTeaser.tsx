"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getUI } from "@/lib/content/ui";
import { initiatives } from "@/lib/content/data";
import { pick, type Locale } from "@/lib/i18n";

export function InitiativesTeaser({ locale }: { locale: Locale }) {
  const ui = getUI(locale);
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCard(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.clientWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }

  return (
    <section data-surface="light" className="overflow-hidden py-20 sm:py-28">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <Reveal>
            <h2 className="max-w-xl font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-5xl">
              {ui.initiativesHome.title}
            </h2>
          </Reveal>
          <div className="hidden shrink-0 gap-3 sm:flex">
            <ArrowBtn dir="prev" onClick={() => scrollByCard(-1)} />
            <ArrowBtn dir="next" onClick={() => scrollByCard(1)} />
          </div>
        </div>
      </Container>

      <div
        ref={trackRef}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 sm:px-8"
        style={{ scrollPaddingLeft: "2rem" }}
      >
        {/* left spacer to align first card with the container edge on wide screens */}
        <div aria-hidden className="hidden w-[max(0px,calc((100vw-1200px)/2))] shrink-0 lg:block" />
        {initiatives.map((it) => (
          <Link
            key={it.slug}
            data-card
            href={`/${locale}/projects/${it.slug}/`}
            className="group relative aspect-[16/11] w-[86%] shrink-0 snap-start overflow-hidden rounded-[var(--radius-lg)] sm:w-[62%] lg:w-[46%]"
          >
            <Image
              src={it.cover}
              alt={pick(it.name, locale)}
              fill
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
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
              <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                {pick(it.name, locale)}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75">
                {pick(it.blurb, locale)}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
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
