"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { IMAGES } from "@/lib/images";
import { RITUAL_BEATS } from "@/lib/copy";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * The Ritual — a scroll-scrubbed pour.
 *
 * The stream draws in, the cup fills, steam rises. Deliberately kept under ~15
 * SVG nodes: an elaborate illustration here is where a build like this quietly
 * spends its whole frame budget for something most visitors scroll past once.
 *
 * Reuses the measured cup geometry from LogoMark so the vessel is the brand's
 * cup, not a generic one.
 */
export function Ritual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  });

  const streamLength = useTransform(scrollYProgress, [0.08, 0.5], [0, 1]);
  const fillScale = useTransform(scrollYProgress, [0.3, 0.82], [0, 1]);
  const steamOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);

  return (
    <section
      id="ritual"
      aria-labelledby="ritual-heading"
      className="relative overflow-hidden py-(--spacing-section)"
    >
      {/* Backdrop: the coffee photograph, pushed right down. */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={IMAGES.coffeeCappuccino.src}
          alt=""
          fill
          sizes="100vw"
          quality={75}
          placeholder="blur"
          blurDataURL={IMAGES.coffeeCappuccino.blurDataURL}
          className="object-cover opacity-[0.13]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-ink" />
      </div>

      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="The Ritual"
          id="ritual-heading"
          title="Twenty-two seconds, give or take."
        />

        <div
          ref={ref}
          className="mt-16 grid items-center gap-14 md:mt-24 md:grid-cols-2 md:gap-20"
        >
          {/* ── The pour ────────────────────────────────────────────────── */}
          <div className="flex justify-center">
            <svg
              viewBox="0 0 160 190"
              aria-hidden="true"
              className="h-72 w-auto text-cream sm:h-80"
              fill="none"
            >
              <defs>
                <clipPath id="ritual-cup-clip">
                  <path d="M38 78 A51.14 51.14 0 1 0 136 78 Z" />
                </clipPath>
              </defs>

              {/* Portafilter spout */}
              <path
                d="M74 8 H102 L98 26 H78 Z"
                fill="currentColor"
                opacity="0.55"
              />

              {/* The stream */}
              <motion.path
                d="M88 26 C88 44 87 58 87.5 74"
                stroke="var(--color-amber)"
                strokeWidth="3.2"
                strokeLinecap="round"
                style={
                  reduce ? { pathLength: 1 } : { pathLength: streamLength }
                }
              />

              {/* Cup: outlined upper half */}
              <path
                d="M47 60 H128 A51.14 51.14 0 0 1 136 78 M47 60 A51.14 51.14 0 0 0 38 78"
                stroke="currentColor"
                strokeWidth="2.8"
              />

              {/* The coffee, rising */}
              <g clipPath="url(#ritual-cup-clip)">
                <motion.rect
                  x="36"
                  y="78"
                  width="102"
                  height="56"
                  fill="var(--color-neon)"
                  style={{
                    scaleY: reduce ? 1 : fillScale,
                    transformOrigin: "50% 134px",
                  }}
                />
              </g>

              {/* Cup silhouette outline over the fill */}
              <path
                d="M38 78 A51.14 51.14 0 1 0 136 78"
                stroke="currentColor"
                strokeWidth="2.8"
              />

              {/* Handle — the brand cue */}
              <path
                d="M97 94 L109 83 A15.4 15.4 0 1 1 109 106 Z M129 94 A10.5 10.5 0 1 0 108 94 A10.5 10.5 0 1 0 129 94 Z"
                fill="var(--color-neon)"
                fillRule="evenodd"
                opacity="0.9"
              />

              {/* Saucer */}
              <path
                d="M34 146 H140"
                stroke="currentColor"
                strokeWidth="3"
              />

              {/* Steam */}
              <motion.g
                stroke="var(--color-amber)"
                strokeWidth="2.4"
                strokeLinecap="round"
                style={{ opacity: reduce ? 0.5 : steamOpacity }}
              >
                <path
                  d="M66 52 Q72 40 66 28"
                  className={reduce ? "" : "animate-steam"}
                />
                <path
                  d="M104 52 Q110 39 104 26"
                  className={reduce ? "" : "animate-steam"}
                  style={{ animationDelay: "1.4s" }}
                />
              </motion.g>
            </svg>
          </div>

          {/* ── The beats ───────────────────────────────────────────────── */}
          <ol className="space-y-9">
            {RITUAL_BEATS.map((beat, i) => (
              <Reveal key={beat.label} delay={i * 0.12}>
                <li className="border-l border-ink-line pl-6">
                  <span className="text-eyebrow text-neon">
                    {String(i + 1).padStart(2, "0")} — {beat.label}
                  </span>
                  <p className="mt-3 text-lg leading-relaxed text-cream">
                    {beat.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
