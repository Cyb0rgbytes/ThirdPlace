"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { MenuCategory } from "@/types";
import { MenuItemRow } from "./MenuItemRow";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * One category: its hero photograph and item list.
 *
 * The photo arrives by curtain wipe (clipPath) rather than a crossfade — it
 * matches the mask-wipe language used for copy elsewhere on the page.
 *
 * Under reduced motion the swap is instant. Note this is a discrete state change
 * the user asked for, not decoration, so AnimatePresence stays in play; only its
 * duration goes to zero.
 */
export function CategoryPanel({ category }: { category: MenuCategory }) {
  const reduce = usePrefersReducedMotion();

  return (
    <motion.div
      role="tabpanel"
      id={`panel-${category.id}`}
      aria-labelledby={`tab-${category.id}`}
      tabIndex={0}
      initial={reduce ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.28 }}
      className="grid gap-10 lg:grid-cols-12 lg:gap-12"
    >
      {/* Hero photo */}
      <div className="lg:col-span-5">
        <motion.div
          initial={
            reduce ? undefined : { clipPath: "inset(0 0 100% 0)", opacity: 0.4 }
          }
          animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
          transition={{
            duration: reduce ? 0 : 0.62,
            ease: [0.16, 1, 0.3, 1],
          }}
          /* 3:4 rather than 4:5 — the source photographs are all 3:2 landscape,
             and a taller crop cuts the actual subject out of frame. */
          className="relative aspect-[3/4] overflow-hidden rounded-(--radius-card) lg:sticky lg:top-28"
        >
          <Image
            src={category.hero.src}
            alt={category.hero.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            quality={90}
            placeholder={category.hero.blurDataURL ? "blur" : "empty"}
            blurDataURL={category.hero.blurDataURL}
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/60 to-transparent p-6 pt-16">
            <p className="text-sm leading-relaxed text-cream">
              {category.blurb}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Item list */}
      <div className="lg:col-span-7">
        <ul className="border-t border-ink-line">
          {category.items.map((item, i) => (
            <MenuItemRow key={item.id} item={item} index={reduce ? 0 : i} />
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
