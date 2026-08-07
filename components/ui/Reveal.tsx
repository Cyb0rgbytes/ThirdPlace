"use client";

import { motion } from "motion/react";
/* These primitives swap plain elements for motion elements, i.e. a structural
 * change, so they use the mount-gated read to keep hydration consistent. */
import { useReducedMotionAfterMount } from "@/lib/usePrefersReducedMotion";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Generic enter-on-scroll reveal: a short rise plus fade. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  once = true,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const reduce = useReducedMotionAfterMount();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Mask-wipe reveal. Text emerges from behind an edge rather than fading, which
 * reads as editorial rather than as a generic web animation.
 */
export function RevealText({
  children,
  delay = 0,
  className,
  direction = "left",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "left" | "up";
}) {
  const reduce = useReducedMotionAfterMount();

  if (reduce) return <div className={className}>{children}</div>;

  const hidden =
    direction === "left"
      ? { clipPath: "inset(0 100% 0 0)" }
      : { clipPath: "inset(100% 0 0 0)" };

  return (
    <motion.div
      className={className}
      initial={{ ...hidden, opacity: 0.001 }}
      whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 1.05, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** A hairline that draws itself from the left. */
export function DrawLine({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotionAfterMount();

  if (reduce)
    return <span className={`block h-px bg-ink-line ${className ?? ""}`} />;

  return (
    <motion.span
      className={`block h-px origin-left bg-ink-line ${className ?? ""}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1, delay, ease: EASE }}
    />
  );
}
