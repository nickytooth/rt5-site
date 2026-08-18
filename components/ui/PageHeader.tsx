import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function PageHeader({
  title,
  lead,
}: {
  title: string;
  lead?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(50% 60% at 15% 0%, oklch(0.81 0.128 84 / 0.12), transparent 60%)",
        }}
      />
      <Container className="relative py-16 sm:py-20">
        <Reveal>
          <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl md:text-6xl">
            {title}
          </h1>
        </Reveal>
        {lead && (
          <Reveal delay={0.06}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              {lead}
            </p>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
