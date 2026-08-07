import * as motion from "motion/react-client";

/**
 * The Third Place cup mark — traced from public/logo.png, pixel-measured.
 *
 * WHY THIS EXISTS AS SVG RATHER THAN THE PNG
 * The PNG *is* transparent (86.7% of its pixels), so there is no white box to
 * defeat — but its artwork is #181717, which is 1.11:1 against our #0A0A0B
 * canvas. On a dark site the cup simply vanishes and only the orange handle
 * survives. Redrawing it in SVG fixes the contrast, keeps the mark crisp at any
 * size, lets `currentColor` retheme it per context, and — the real payoff —
 * makes it animatable for the hero ignition.
 *
 * MEASURED GEOMETRY (source 512x259; mark occupies x 175..356, y 13..142)
 *   cup circle   centre (278, 62)  r 78     → bottom y 140, left flank x 200
 *   flat rim     y 13, spanning x 218..305
 *   coffee line  y 41 — above it the cup is an outline, below it solid fill
 *   handle ring  centre (330, 66) outer r ~23.5, hole centre (328, 66) r 16
 *   handle tip   reaches x 294, pointing LEFT into the cup
 *   base bars    x 199..325, at y 130.5 and y 140, weight 4
 *   cue triangle apex x 175 (points LEFT), base x 182, y 132..138
 *
 * Mapped to viewBox "0 0 119 85" by  sx = (x-175)*0.6557,  sy = (y-13)*0.6557.
 * The sampled brand orange is rgb(234,100,74) = #EA644A, which is what
 * --color-neon is set to. Don't "correct" it to a rounder hex.
 */

type Props = {
  /** "draw" animates the mark on; "static" renders it finished. */
  variant?: "static" | "draw";
  className?: string;
  /** Provide to expose the mark to assistive tech; omit for decorative use. */
  title?: string;
  /** Seconds to wait before the draw begins. */
  delay?: number;
};

const EASE_DRAW = [0.65, 0, 0.35, 1] as const;
const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const EASE_BACK = [0.34, 1.56, 0.64, 1] as const;

/** The cup's outlined upper half: flat rim, then shoulders down to the coffee. */
const PATH_UPPER =
  "M28.2 0 H85.2 A51.14 51.14 0 0 1 116.8 18.36 M28.2 0 A51.14 51.14 0 0 0 18.28 18.36";

/** The coffee: the major circle segment below the coffee line. */
const PATH_COFFEE = "M18.28 18.36 A51.14 51.14 0 1 0 116.8 18.36 Z";

/** Teardrop handle + ring hole (evenodd cuts the hole out). */
const PATH_HANDLE =
  "M78.03 34.75 L90.49 22.95 A15.41 15.41 0 1 1 90.49 46.55 Z " +
  "M110.81 34.75 A10.49 10.49 0 1 0 89.83 34.75 A10.49 10.49 0 1 0 110.81 34.75 Z";

export function LogoMark({
  variant = "static",
  className,
  title,
  delay = 0,
}: Props) {
  const draw = variant === "draw";

  /** Stroke draw-on, staggered by index. */
  const strokeIn = (i: number) =>
    draw
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: {
            pathLength: {
              duration: 1,
              delay: delay + i * 0.13,
              ease: EASE_DRAW,
            },
            opacity: { duration: 0.16, delay: delay + i * 0.13 },
          },
        }
      : {};

  return (
    <svg
      /* Tight to the artwork, with 1.5u of bleed top and bottom so the rim and
       * base-bar strokes are not clipped by half their own width. The empty
       * span between the cue triangle (x 0–4.6) and the cup (x 16.4) is faithful
       * to the source logo, not padding. */
      viewBox="0 -1.5 118.7 87"
      className={className}
      fill="none"
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      strokeLinecap="butt"
    >
      {/* 1 — the empty upper cup, drawn first */}
      <motion.path
        d={PATH_UPPER}
        stroke="currentColor"
        strokeWidth="2.6"
        {...strokeIn(0)}
      />

      {/* 2 — the coffee, rising into the cup */}
      <motion.path
        d={PATH_COFFEE}
        fill="currentColor"
        {...(draw
          ? {
              initial: { opacity: 0, scaleY: 0.15 },
              animate: { opacity: 1, scaleY: 1 },
              transition: {
                duration: 0.8,
                delay: delay + 0.4,
                ease: EASE_OUT,
              },
              style: { transformOrigin: "50% 18.36px" },
            }
          : {})}
      />

      {/* 3 — the orange handle: the one element that already reads on dark */}
      <motion.path
        d={PATH_HANDLE}
        fill="var(--color-neon)"
        fillRule="evenodd"
        {...(draw
          ? {
              initial: { opacity: 0, scale: 0.5 },
              animate: { opacity: 1, scale: 1 },
              transition: {
                duration: 0.65,
                delay: delay + 0.72,
                ease: EASE_BACK,
              },
              style: { transformOrigin: "101.6px 34.75px" },
            }
          : {})}
      />

      {/* 4 — the two base bars */}
      <motion.path
        d="M15.74 77.04 H98.35"
        stroke="currentColor"
        strokeWidth="2.62"
        {...strokeIn(2)}
      />
      <motion.path
        d="M15.74 83.27 H98.35"
        stroke="currentColor"
        strokeWidth="2.62"
        {...strokeIn(3)}
      />

      {/* 5 — the left-pointing cue triangle */}
      <motion.path
        d="M0 80 L4.59 78.03 V81.96 Z"
        fill="currentColor"
        {...(draw
          ? {
              initial: { opacity: 0, x: 5 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.45, delay: delay + 1.05 },
            }
          : {})}
      />
    </svg>
  );
}
