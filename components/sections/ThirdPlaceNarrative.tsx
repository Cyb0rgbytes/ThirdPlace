"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { NARRATIVE_BEATS, NARRATIVE_CLOSE, NARRATIVE_INTRO } from "@/lib/copy";
import { useReducedMotionAfterMount } from "@/lib/usePrefersReducedMotion";

/**
 * THE CENTREPIECE — "the three places".
 *
 * A pinned stage scrubbed by scroll through three beats: home, work, here.
 * Each beat fades in, tightens its letter-spacing as it arrives (tracking
 * closing reads as *focusing*, and it is unusual enough to feel authored), and
 * hands over to the next. The third beat never fades out — it locks in, and the
 * neon glow ignites behind it, tying back to the sign in the hero.
 *
 * Deliberately NOT springed: a scrubbed narrative must track the scroll 1:1 or
 * it feels laggy and disconnected from the wheel.
 *
 * REDUCED MOTION gets a genuine structural fallback, not just disabled
 * transforms. Killing the animation alone would leave 300vh of empty scrolling
 * — the worst possible outcome for someone who asked for less motion.
 */

/**
 * [fadeInStart, fullyVisible, fadeOutEnd] per beat.
 *
 * The ranges OVERLAP deliberately: each beat begins arriving before the previous
 * one has finished leaving, so there is never a frame where the stage is empty.
 * Non-overlapping ranges leave visible dead gaps mid-scrub.
 */
const BEAT_RANGES = [
  [0.0, 0.2, 0.36],
  [0.28, 0.5, 0.68],
  [0.6, 0.8, 1.0],
] as const;

export function ThirdPlaceNarrative() {
  // Structural swap, so this must be the mount-gated read — the server renders
  // the scrubbed version and the static grid replaces it after hydration.
  const reduce = useReducedMotionAfterMount();

  if (reduce) return <StaticFallback />;
  return <ScrubbedNarrative />;
}

function ScrubbedNarrative() {
  const outerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="third-place"
      aria-labelledby="third-place-heading"
      className="relative"
    >
      {/* Shorter on mobile: 220vh keeps the beats readable without an
          interminable scroll on a small screen. */}
      <div ref={outerRef} className="relative h-[220vh] md:h-[300vh]">
        <div className="sticky top-0 flex h-[100dvh] items-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-[88rem] gap-x-12 px-5 sm:px-8 md:grid-cols-12">
            <h2 id="third-place-heading" className="sr-only">
              The idea behind the name
            </h2>

            {/* The intro holds the right-hand column so the stage is not
                half-empty on wide screens, and it fades as the beats arrive. */}
            <div className="md:col-span-4 md:col-start-9 md:row-start-1 md:self-start md:pt-4">
              <IntroBlock progress={scrollYProgress} />
            </div>

            {/* The beats occupy the left. The container is tall enough for the
                longest beat (three lines of copy plus the address line), or the
                final beat overlaps the rail. */}
            <div className="md:col-span-7 md:row-start-1">
              <div className="relative h-[24rem] sm:h-[22rem]">
                {NARRATIVE_BEATS.map((beat, i) => (
                  <Beat
                    key={beat.word}
                    beat={beat}
                    index={i}
                    progress={scrollYProgress}
                  />
                ))}
              </div>

              <ProgressRail progress={scrollYProgress} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IntroBlock({ progress }: { progress: MotionValue<number> }) {
  /* Dims rather than disappears: it stays as quiet context beside the beats
   * instead of leaving a hole in the right-hand column. */
  const opacity = useTransform(progress, [0, 0.18, 0.34], [1, 0.55, 0.28]);

  return (
    <motion.div style={{ opacity }}>
      <span className="text-eyebrow text-cream-faint">The idea</span>
      <p className="mt-4 text-base leading-relaxed text-cream-dim">
        {NARRATIVE_INTRO}
      </p>
    </motion.div>
  );
}

function Beat({
  beat,
  index,
  progress,
}: {
  beat: (typeof NARRATIVE_BEATS)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const [start, peak, end] = BEAT_RANGES[index];
  const isLast = index === NARRATIVE_BEATS.length - 1;

  // The final beat holds at full opacity instead of fading out.
  const opacity = useTransform(
    progress,
    isLast ? [start, peak] : [start, (start + peak) / 2, peak, end],
    isLast ? [0, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(progress, [start, peak], [42, 0]);
  const tracking = useTransform(progress, [start, peak], ["0.36em", "0.02em"]);

  // Glow ignites behind the third word only.
  const glow = useTransform(
    progress,
    [start, start + 0.14],
    isLast ? [0, 1] : [0, 0],
  );
  const textShadow = useTransform(glow, (v) =>
    v > 0.02
      ? `0 0 ${18 * v}px color-mix(in oklab, var(--color-neon) ${Math.round(70 * v)}%, transparent), 0 0 ${56 * v}px color-mix(in oklab, var(--color-neon) ${Math.round(34 * v)}%, transparent)`
      : "none",
  );

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-x-0 top-0"
      aria-hidden="true"
    >
      <motion.div style={{ y }}>
        <span className="text-eyebrow text-neon">{beat.ordinal} place</span>
        <motion.p
          style={{ letterSpacing: tracking, textShadow }}
          className={`mt-4 font-display text-[clamp(3rem,10vw,8rem)] leading-[0.95] ${
            isLast ? "text-neon" : "text-cream"
          }`}
        >
          {beat.word}
        </motion.p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-dim">
          {beat.line}
        </p>
        {isLast && (
          <p className="mt-7 font-mono text-sm tracking-[0.16em] text-amber">
            {NARRATIVE_CLOSE}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}

function ProgressRail({ progress }: { progress: MotionValue<number> }) {
  return (
    <div aria-hidden="true" className="mt-10 flex gap-2.5">
      {BEAT_RANGES.map(([start, peak], i) => (
        <RailSegment key={i} progress={progress} start={start} peak={peak} />
      ))}
    </div>
  );
}

/** One segment, so useTransform is never called inside a loop body. */
function RailSegment({
  progress,
  start,
  peak,
}: {
  progress: MotionValue<number>;
  start: number;
  peak: number;
}) {
  const scaleX = useTransform(progress, [start, peak], [0, 1]);
  return (
    <div className="h-px flex-1 bg-ink-line">
      <motion.div style={{ scaleX }} className="h-full origin-left bg-neon" />
    </div>
  );
}

/**
 * Reduced-motion / no-JS structure: the same content as a static three-column
 * grid at normal document height. No pinning, no 300vh, nothing to scroll past.
 */
function StaticFallback() {
  return (
    <section
      id="third-place"
      aria-labelledby="third-place-heading"
      className="mx-auto max-w-[88rem] px-5 py-(--spacing-section) sm:px-8"
    >
      <h2 id="third-place-heading" className="sr-only">
        The idea behind the name
      </h2>
      <p className="max-w-2xl text-lg leading-relaxed text-cream-dim">
        {NARRATIVE_INTRO}
      </p>

      <div className="mt-14 grid gap-12 md:grid-cols-3">
        {NARRATIVE_BEATS.map((beat, i) => {
          const isLast = i === NARRATIVE_BEATS.length - 1;
          return (
            <div key={beat.word}>
              <span className="text-eyebrow text-neon">
                {beat.ordinal} place
              </span>
              <p
                className={`mt-4 font-display text-5xl leading-none ${
                  isLast ? "text-neon neon-glow" : "text-cream"
                }`}
              >
                {beat.word}
              </p>
              <p className="mt-5 leading-relaxed text-cream-dim">{beat.line}</p>
            </div>
          );
        })}
      </div>

      <p className="mt-12 font-mono text-sm tracking-[0.16em] text-amber">
        {NARRATIVE_CLOSE}
      </p>
    </section>
  );
}
