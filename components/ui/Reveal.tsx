"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

/**
 * Scroll-reveal wrapper (emil-design-eng: enter with ease-out, start from a
 * visible-ish state, honor reduced motion). Content is visible by default and
 * only animates as an enhancement.
 *
 * Renders a <div>; pass `as="li"` when the wrapper sits directly inside a list.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li";
}) {
  const reduce = useReducedMotion();

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay,
        ease: [0.23, 1, 0.32, 1],
      },
    },
  };

  const Tag = as === "li" ? motion.li : motion.div;

  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      {children}
    </Tag>
  );
}
