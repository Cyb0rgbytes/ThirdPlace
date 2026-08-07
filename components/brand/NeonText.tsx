"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * Per-letter neon ignition.
 *
 * The café's real sign is neon, so the wordmark should strike like a gas tube
 * rather than fade in: each letter runs the `neon-flicker` keyframe (four
 * stutter steps, then settle) on a stagger. A plain opacity transition would
 * throw away the one animation this brand actually owns.
 *
 * HYDRATION NOTE
 * The DOM structure here is identical whether or not motion is reduced — the
 * letters are always split into spans, and reduced motion only drops the
 * animation class. Branching the *markup* on a client-only media query (as an
 * earlier version did) produces a hydration mismatch, because the server cannot
 * know the preference. Only the className/style varies, which React tolerates
 * and which the base layer's reduced-motion rule would neutralise anyway.
 */

type Props = {
  text: string;
  className?: string;
  /** Seconds before the first letter strikes. */
  delay?: number;
  /** Seconds between letters. */
  stagger?: number;
  as?: "h1" | "h2" | "span" | "div";
};

export function NeonText({
  text,
  className,
  delay = 0,
  stagger = 0.055,
  as: Tag = "span",
}: Props) {
  const reduce = usePrefersReducedMotion();
  const words = text.split(" ");
  let index = 0;

  return (
    <Tag
      className={className}
      aria-label={text}
      // Settled glow is applied either way; the keyframe ends here too.
      style={reduce ? { textShadow: "var(--shadow-neon)" } : undefined}
    >
      {words.map((word, w) => (
        // Each word is inline-block so lines break between words, never inside.
        <span key={w} className="inline-block whitespace-nowrap">
          {[...word].map((char) => {
            const i = index++;
            return (
              <span
                key={i}
                aria-hidden="true"
                className={
                  reduce ? "inline-block" : "animate-neon-flicker inline-block"
                }
                style={
                  reduce
                    ? undefined
                    : { animationDelay: `${delay + i * stagger}s` }
                }
              >
                {char}
              </span>
            );
          })}
          {w < words.length - 1 && (
            <span aria-hidden="true" className="inline-block">
              &nbsp;
            </span>
          )}
        </span>
      ))}
    </Tag>
  );
}

/**
 * The same ignition for a single line that must not be split per character —
 * long copy, and Arabic, where per-glyph splitting would break cursive joins.
 */
export function NeonLine({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = usePrefersReducedMotion();

  return (
    <motion.span
      className={className}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.span>
  );
}
