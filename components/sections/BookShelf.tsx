"use client";

import { motion } from "motion/react";
import { BOOKS } from "@/lib/gallery";
import { Reveal } from "@/components/ui/Reveal";

/**
 * The shelf — book spines that tilt out when you point at them.
 *
 * Hover is user-initiated rather than autoplaying, so the tilt survives the
 * reduced-motion preference (shortened by the global transition-duration rule
 * in the base layer). The 3D tilt needs perspective on the container, not the
 * child, or every spine rotates about the page instead of itself.
 */
export function BookShelf() {
  return (
    <div className="mt-20 md:mt-28">
      <Reveal>
        <div className="flex items-baseline justify-between gap-6">
          <h3 className="text-eyebrow text-cream-faint">
            On the shelf, if you are staying
          </h3>
          <span className="hidden font-mono text-[0.625rem] tracking-[0.14em] text-cream-faint sm:block">
            Borrow it. Bring it back.
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <ul
          aria-label="Books available to read in the café"
          className="mt-7 flex items-end justify-center gap-1.5 overflow-x-auto pb-0 sm:gap-2"
          style={{ perspective: "900px" }}
        >
          {BOOKS.map((book, i) => (
            <motion.li
              key={book.title}
              whileHover={{ rotateY: -14, y: -10 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              style={{
                backgroundColor: book.color,
                color: book.ink,
                transformOrigin: "bottom center",
                // Staggered heights: a real shelf is never flush.
                height: `${17 + (i % 3) * 1.5}rem`,
              }}
              className="flex w-10 shrink-0 cursor-default items-center justify-center rounded-t-[2px] shadow-(--shadow-lift) sm:w-12"
              title={`${book.title} — ${book.author}`}
            >
              {/* Vertical text is centred with padding rather than pinned to the
                  bottom, so a long title cannot overflow the spine. */}
              <span
                className="px-1 text-[0.6875rem] leading-none font-medium tracking-wide"
                style={{
                  writingMode: "vertical-rl",
                  rotate: "180deg",
                  maxHeight: "100%",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {book.title}
              </span>
            </motion.li>
          ))}
        </ul>
      </Reveal>

      {/* The shelf plank the spines stand on. */}
      <div className="mx-auto h-2 w-full max-w-lg rounded-(--radius-card) bg-gradient-to-b from-[#3A2A1E] to-[#1E1410] shadow-(--shadow-lift)" />
    </div>
  );
}
