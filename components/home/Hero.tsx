"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/lib/i18n";

const BRAND_LINES = ["Round Table", "5 Varna"];
const MOTTO_LINES = ["Adopt", "Adapt", "Improve"];

export function Hero({ locale }: { locale: Locale }) {
  const reduce = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -50]);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.1, delayChildren: 0.2 } },
  };
  const line: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : "0.55em", filter: reduce ? "blur(0px)" : "blur(14px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.85, ease: [0.23, 1, 0.32, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative -mt-[88px] flex min-h-[100svh] items-end overflow-hidden bg-[oklch(0.12_0.006_70)]"
    >
      <motion.div style={{ scale: imageScale, y: imageY }} className="absolute inset-0">
        <Image
          src="/photos/hero.jpg"
          alt="Round Table 5 Varna"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* legibility scrims */}
      <div aria-hidden className="absolute inset-0 bg-black/40" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, oklch(0.09 0.006 70 / 0.94) 0%, oklch(0.09 0.006 70 / 0.5) 34%, transparent 66%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-32"
        style={{
          background: "linear-gradient(to bottom, oklch(0.09 0.006 70 / 0.55), transparent)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(65% 60% at 0% 100%, oklch(0.81 0.128 84 / 0.18), transparent 55%)",
        }}
      />

      <Container className="relative w-full pb-14 pt-28 sm:pb-20">
        <motion.div
          style={{ y: contentY }}
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
        >
          {/* left: club name */}
          <h1 className="font-hero text-[clamp(2.8rem,8vw,7.5rem)] font-bold uppercase leading-[0.84] tracking-[-0.005em] text-white lg:mb-16">
            {BRAND_LINES.map((l, i) => (
              <motion.span key={l} variants={line} className="block">
                {l}
                {i === BRAND_LINES.length - 1 && <span className="text-gold">.</span>}
              </motion.span>
            ))}
          </h1>

          {/* right, slightly lower: the motto */}
          <p className="font-hero text-[clamp(2.4rem,6vw,5.5rem)] font-bold uppercase leading-[0.86] tracking-[-0.005em] text-white lg:text-right">
            {MOTTO_LINES.map((l) => (
              <motion.span key={l} variants={line} className="block">
                {l}
                <span className="text-gold">.</span>
              </motion.span>
            ))}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
