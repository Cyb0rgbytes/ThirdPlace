"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import type { MenuCategory, CategoryId } from "@/types";

/**
 * Category tabs — a real ARIA tablist with arrow-key navigation, not divs with
 * onClick. The active indicator is one shared `layoutId` element so it SLIDES
 * between categories instead of popping; a single layout animation is cheap and
 * it is the highest-value polish in the section.
 */
export function CategoryRail({
  categories,
  active,
  onChange,
}: {
  categories: MenuCategory[];
  active: CategoryId;
  onChange: (id: CategoryId) => void;
}) {
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onKeyDown = (e: React.KeyboardEvent) => {
    const order = categories.map((c) => c.id);
    const i = order.indexOf(active);
    let next: CategoryId | null = null;

    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      next = order[(i + 1) % order.length];
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      next = order[(i - 1 + order.length) % order.length];
    } else if (e.key === "Home") {
      next = order[0];
    } else if (e.key === "End") {
      next = order[order.length - 1];
    }

    if (next) {
      e.preventDefault();
      onChange(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Menu categories"
      aria-orientation="vertical"
      onKeyDown={onKeyDown}
      /* Mobile: a horizontal scroll-snap strip. Desktop: a vertical rail. */
      className="-mx-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-col md:gap-1 md:overflow-visible md:px-0 md:pb-0"
    >
      {categories.map((cat) => {
        const selected = cat.id === active;
        return (
          <button
            key={cat.id}
            ref={(el) => {
              tabRefs.current[cat.id] = el;
            }}
            role="tab"
            id={`tab-${cat.id}`}
            aria-selected={selected}
            aria-controls={`panel-${cat.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(cat.id)}
            className={`relative shrink-0 snap-start px-4 py-3 text-left whitespace-nowrap transition-colors md:w-full ${
              selected
                ? "text-cream"
                : "text-cream-faint hover:text-cream-dim"
            }`}
          >
            {selected && (
              <motion.span
                layoutId="menuIndicator"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-(--radius-card) border border-neon/35 bg-neon/8"
              />
            )}
            <span className="flex items-baseline gap-2.5">
              <span className="font-display text-lg">{cat.label}</span>
              <span
                lang="ar"
                dir="rtl"
                className="text-xs text-cream-faint"
              >
                {cat.labelAr}
              </span>
            </span>
            <span className="mt-0.5 hidden font-mono text-[0.625rem] tracking-[0.14em] text-cream-faint md:block">
              {String(cat.items.length).padStart(2, "0")} items
            </span>
          </button>
        );
      })}
    </div>
  );
}
