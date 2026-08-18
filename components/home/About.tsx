import { PlayCircle, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getUI } from "@/lib/content/ui";
import type { Locale } from "@/lib/i18n";

const VIDEO_SRC: string | null = "/videos/intro.mp4";
const VIDEO_POSTER = "/videos/intro-poster.jpg";

export function About({ locale }: { locale: Locale }) {
  const ui = getUI(locale);

  return (
    <section data-surface="light" className="py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.68fr_1.5fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-deep">
                {ui.about.kicker}
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 max-w-xl font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-[2.9rem]">
                {ui.about.title}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                {ui.about.body}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <a
                href={`/${locale}/about/`}
                className="group mt-8 inline-flex items-center gap-2 text-base font-semibold text-ink"
              >
                <span className="border-b-2 border-gold pb-0.5">{ui.nav.about}</span>
                <ArrowUpRight
                  size={18}
                  weight="bold"
                  className="text-gold-deep transition-transform duration-200 [transition-timing-function:var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <VideoBlock label={locale === "bg" ? "Видео скоро" : "Video coming soon"} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function VideoBlock({ label }: { label: string }) {
  if (VIDEO_SRC) {
    return (
      <video
        autoPlay
        muted
        loop
        playsInline
        controls
        poster={VIDEO_POSTER}
        preload="metadata"
        className="aspect-video w-full rounded-[var(--radius-lg)] border border-line-strong object-cover shadow-[var(--shadow)]"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>
    );
  }
  return (
    <div className="relative grid aspect-video w-full place-items-center overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-[oklch(0.16_0.006_70)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 40%, oklch(0.81 0.128 84 / 0.14), transparent 60%)",
        }}
      />
      <div className="relative flex flex-col items-center gap-3 text-white">
        <PlayCircle size={64} weight="thin" className="text-gold" />
        <span className="text-sm font-medium uppercase tracking-[0.2em] text-white/70">
          {label}
        </span>
      </div>
    </div>
  );
}
