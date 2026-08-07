"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * Scroll progress, drawn as a filling coffee cup.
 *
 * Uses the same measured cup geometry as LogoMark, so the indicator is
 * recognisably the brand's cup rather than a generic glyph. The liquid is a
 * rect scaled from its bottom edge and clipped to the cup silhouette.
 *
 * Kept for reduced-motion users: this is an informational progress indicator,
 * not decoration. Hidden below md — it would crowd a phone screen.
 */
export function ScrollProgressCup() {
  const { scrollYProgress } = useScroll();
  // Springing progress is right here: the indicator should feel weighted,
  // and it is not scrubbing a narrative that needs 1:1 tracking.
  const fill = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      /* Bottom-RIGHT: the hero photograph has the café's own sign in its lower
       * left, and an indicator sitting on top of it read as a collision. */
      className="pointer-events-none fixed right-7 bottom-7 z-40 hidden md:block"
    >
      <svg viewBox="0 -1.5 118.7 87" className="h-11 w-auto text-cream-faint">
        <defs>
          {/* One closed path for the whole cup bowl. Two overlapping subpaths
           * (as an earlier version had) let the even-odd rule punch a hole where
           * they intersected, which showed up as a stray wedge. */}
          <clipPath id="cup-clip">
            <path d="M28.2 0 H85.2 A51.14 51.14 0 0 1 116.8 18.36 A51.14 51.14 0 1 1 18.28 18.36 A51.14 51.14 0 0 1 28.2 0 Z" />
          </clipPath>
        </defs>

        {/* Cup outline */}
        <path
          d="M28.2 0 H85.2 A51.14 51.14 0 0 1 116.8 18.36 M28.2 0 A51.14 51.14 0 0 0 18.28 18.36"
          stroke="currentColor"
          strokeWidth="2.6"
          fill="none"
        />
        <path
          d="M18.28 18.36 A51.14 51.14 0 1 0 116.8 18.36 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          opacity="0.5"
        />

        {/* The liquid: a rect covering the cup, scaled up from the bottom. */}
        <g clipPath="url(#cup-clip)">
          <motion.rect
            x="16"
            y="0"
            width="102"
            height="84"
            fill="var(--color-neon)"
            style={{ scaleY: fill, transformOrigin: "50% 84px" }}
          />
        </g>

        {/* The handle stays constant — it is the brand cue. */}
        <path
          d="M78.03 34.75 L90.49 22.95 A15.41 15.41 0 1 1 90.49 46.55 Z M110.81 34.75 A10.49 10.49 0 1 0 89.83 34.75 A10.49 10.49 0 1 0 110.81 34.75 Z"
          fill="currentColor"
          fillRule="evenodd"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
