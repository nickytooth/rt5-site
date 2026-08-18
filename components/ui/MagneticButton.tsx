"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/cn";

/**
 * Primary CTA that leans toward the cursor (spring-interpolated, off the React
 * render cycle) and presses on click. Static under reduced motion.
 */
export function MagneticButton({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 13, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 160, damping: 13, mass: 0.35 });

  function onMove(e: React.MouseEvent) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-gold px-7 text-base font-semibold text-gold-ink",
        "shadow-[0_10px_40px_-12px_oklch(0.81_0.128_84_/_0.5)] hover:brightness-105",
        className,
      )}
    >
      {children}
    </motion.a>
  );
}
