"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { LogoMark } from "@/components/brand/LogoMark";
import { NeonText, NeonLine } from "@/components/brand/NeonText";
import { IMAGES } from "@/lib/images";
import { SITE } from "@/lib/site";
import { useReducedMotionAfterMount } from "@/lib/usePrefersReducedMotion";

/**
 * Hero — the neon ignition.
 *
 * TWO CONSTRAINTS SHAPED THIS SECTION:
 *
 * 1. LCP. The photo renders at full opacity from the first paint and a dark
 *    overlay fades OUT over it, rather than the photo fading in. Animating the
 *    LCP element's opacity from 0 delays the measurement and costs real score.
 *
 * 2. The source photo is 516x387 — by far the weakest asset, carrying the most
 *    visual weight. Rather than upscale it and look soft, it is presented as
 *    atmosphere: a heavy scrim, a slight permanent blur, grain, and a slow Ken
 *    Burns drift. The neon sign and string lights survive that treatment; sharp
 *    detail was never available to lose. If a high-resolution exterior shot
 *    arrives, reduce `blur-[2px]` and raise the quality here.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  // Mount-gated: the mount overlay and the LogoMark variant change structure.
  const reduce = useReducedMotionAfterMount();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex h-[100dvh] min-h-[36rem] items-center justify-center overflow-hidden"
    >
      {/* ── The photograph ─────────────────────────────────────────────── */}
      <motion.div
        style={reduce ? undefined : { y: photoY, scale: photoScale }}
        className="absolute inset-0 -z-10"
      >
        <div
          className={`relative h-full w-full ${reduce ? "" : "animate-ken-burns"}`}
        >
          <Image
            src={IMAGES.heroExterior.src}
            alt={IMAGES.heroExterior.alt}
            fill
            priority
            fetchPriority="high"
            quality={90}
            sizes="100vw"
            placeholder="blur"
            blurDataURL={IMAGES.heroExterior.blurDataURL}
            // The blur is doing real work here: it hides the upscaling of a
            // 516px-wide source stretched across a full viewport.
            className="scale-105 object-cover blur-[2px]"
          />
        </div>
      </motion.div>

      {/* Scrim — the photo has neon and string lights in it, so text contrast
          is guaranteed nowhere without this. The vignette additionally kills the
          café's own sign in the lower left, which otherwise competes with the
          headline for the same attention. */}
      <div className="photo-scrim absolute inset-0 -z-10" />
      <div className="photo-vignette absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-ink/45" />
      {/* Grain sits above the scrim: texture, and it masks the softness. */}
      <div className="grain absolute inset-0 -z-10" />

      {/* Overlay that fades out on mount, so the PHOTO never animates opacity. */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-ink"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0.28 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />
      )}

      {/* ── The lockup ─────────────────────────────────────────────────── */}
      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex flex-col items-center px-5 text-center"
      >
        <LogoMark
          variant={reduce ? "static" : "draw"}
          delay={0.25}
          title={`${SITE.name} logo`}
          className="h-20 w-auto text-cream sm:h-24"
        />

        <h1
          id="hero-heading"
          /* The display clamp's 9vw term would run the wordmark almost edge to
             edge at 1440px+. Capping the font-size directly (rather than the box
             width, which a single line ignores) keeps breathing room at the
             sides while staying fluid on small screens. */
          className="mt-9 font-display text-[clamp(2.75rem,8vw,6.5rem)] leading-[var(--leading-display)] text-cream"
        >
          <NeonText
            text="THE THIRD PLACE"
            as="span"
            delay={1.15}
            stagger={0.05}
            className="block text-neon"
          />
        </h1>

        <NeonLine delay={2.2} className="mt-7 block">
          <span className="text-eyebrow text-cream">{SITE.tagline}</span>
        </NeonLine>

        <NeonLine delay={2.4} className="mt-3 block">
          <span lang="ar" dir="rtl" className="text-base text-cream-dim">
            {SITE.nameAr}
          </span>
        </NeonLine>

        <NeonLine delay={2.6} className="mt-10 block">
          <span className="font-mono text-xs tracking-[0.18em] text-cream-faint">
            {SITE.address.villa} · {SITE.address.street} · {SITE.address.city}
          </span>
        </NeonLine>
      </motion.div>

      {/* ── Scroll cue ─────────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute bottom-9 left-1/2 -translate-x-1/2"
      >
        <div className="relative h-14 w-px bg-gradient-to-b from-transparent via-cream-faint to-transparent">
          <span className="animate-cue-travel absolute -left-[2px] top-0 block h-[5px] w-[5px] rounded-full bg-neon" />
        </div>
      </div>
    </section>
  );
}
