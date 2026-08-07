"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { CategoryRail } from "@/components/menu/CategoryRail";
import { CategoryPanel } from "@/components/menu/CategoryPanel";
import { PlaceholderNotice } from "@/components/menu/PlaceholderNotice";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MENU } from "@/lib/menu";
import type { CategoryId } from "@/types";

/**
 * The menu.
 *
 * Category switching is TAB STATE, not scroll-driven. This is the one section
 * visitors need to actually use, and a scroll-hijacked menu is hostile: you
 * cannot skim it, cannot land on a category from a link, and cannot get back.
 * The animation budget goes into the transition, not into the navigation model.
 */
export function Menu() {
  const [active, setActive] = useState<CategoryId>(MENU[0].id);
  const category = MENU.find((c) => c.id === active) ?? MENU[0];

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="mx-auto max-w-[88rem] px-5 py-(--spacing-section) sm:px-8"
    >
      <SectionHeading
        index="03"
        eyebrow="The Menu"
        id="menu-heading"
        title="All day, every day."
        intro="Coffee pulled to order, a kitchen that does not stop at eleven, and a dessert list built for people who intend to stay."
      />

      <PlaceholderNotice />

      <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-3">
          <div className="md:sticky md:top-28">
            <CategoryRail
              categories={MENU}
              active={active}
              onChange={setActive}
            />
          </div>
        </div>

        <div className="md:col-span-9">
          {/* mode="wait" so the outgoing panel clears before the next wipes in;
              overlapping two full-height panels causes a visible height jump. */}
          <AnimatePresence mode="wait" initial={false}>
            <CategoryPanel key={category.id} category={category} />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
