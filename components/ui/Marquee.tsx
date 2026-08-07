"use client";

import { useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useReducedMotionAfterMount } from "@/lib/usePrefersReducedMotion";

/**
 * Infinite marquee, coupled to scroll velocity.
 *
 * Base drift runs continuously; scrolling adds to it, so the row accelerates
 * with the page and briefly reverses when you scroll up. The velocity signal
 * MUST be springed — raw scroll velocity is spiky and looks broken.
 *
 * Accessibility: WCAG 2.2.2 requires a way to stop motion that lasts more than
 * five seconds, so this pauses on hover AND focus-within, independent of the
 * reduced-motion preference. Under reduced motion the track becomes a plain
 * horizontally-scrollable strip so the content stays reachable.
 */
export function Marquee({
  children,
  /** Seconds for one full cycle. Larger = slower. */
  duration = 40,
  reverse = false,
  /** Disable the velocity coupling (touch velocity is too spiky to read well). */
  velocityCoupled = true,
  className,
}: {
  children: React.ReactNode;
  duration?: number;
  reverse?: boolean;
  velocityCoupled?: boolean;
  className?: string;
}) {
  // Structural swap (animated track vs. plain scroll strip), so mount-gated.
  const reduce = useReducedMotionAfterMount();
  const [paused, setPaused] = useState(false);

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 340,
  });
  const velocityFactor = useTransform(smoothVelocity, [-1800, 1800], [-4, 4], {
    clamp: false,
  });

  const direction = reverse ? 1 : -1;

  useAnimationFrame((_t, delta) => {
    if (reduce || paused) return;

    // Percent of the track to move this frame at the base rate.
    let moveBy = direction * (100 / duration) * (delta / 1000);

    if (velocityCoupled) {
      moveBy += direction * moveBy * velocityFactor.get();
    }

    // The track holds two copies of the children, so -50% is one full cycle.
    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  if (reduce) {
    return (
      <div
        className={`flex gap-5 overflow-x-auto pb-3 ${className ?? ""}`}
        tabIndex={0}
        role="group"
        aria-label="Scrollable photo strip"
      >
        {children}
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden ${className ?? ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <motion.div style={{ x }} className="flex w-max gap-5">
        {/* Two copies: the second seamlessly replaces the first at -50%. */}
        <div className="flex shrink-0 gap-5">{children}</div>
        <div aria-hidden="true" className="flex shrink-0 gap-5">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
