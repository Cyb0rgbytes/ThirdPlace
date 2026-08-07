"use client";

import { motion } from "motion/react";
import type { MenuItem } from "@/types";
import { formatPrice } from "@/lib/menu";
import { SITE } from "@/lib/site";

const TAG_LABEL: Record<string, string> = {
  vegan: "Vegan",
  vegetarian: "Veg",
  "gluten-free": "GF",
  spicy: "Spicy",
  signature: "Signature",
  new: "New",
};

export function MenuItemRow({
  item,
  index,
}: {
  item: MenuItem;
  index: number;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: index * 0.04,
        ease: [0.16, 1, 0.3, 1],
      }}
      /* Hover affordances are gated on a fine pointer so touch devices never
         get a state they cannot reach. */
      className="group relative border-b border-ink-line py-5"
    >
      <div className="flex items-baseline justify-between gap-5">
        <div className="min-w-0">
          <h4 className="font-display text-xl text-cream">
            {item.name}
            {item.nameAr && (
              <span
                lang="ar"
                dir="rtl"
                className="ml-3 align-middle text-sm text-cream-faint"
              >
                {item.nameAr}
              </span>
            )}
          </h4>
          <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-cream-faint">
            {item.description}
          </p>

          {item.tags && item.tags.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className={`rounded-(--radius-pill) border px-2.5 py-0.5 font-mono text-[0.625rem] tracking-[0.12em] uppercase ${
                    tag === "signature" || tag === "new"
                      ? "border-neon/40 text-neon-bright"
                      : "border-ink-line text-cream-faint"
                  }`}
                >
                  {TAG_LABEL[tag] ?? tag}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="shrink-0 text-right">
          <span className="font-mono text-sm tracking-[0.06em] text-amber">
            {formatPrice(item.price, SITE.currency.code)}
          </span>
        </div>
      </div>

      {/* The leading rule extends on hover — pointer-fine only. */}
      <span className="pointer-events-none absolute bottom-0 left-0 hidden h-px w-full origin-left scale-x-0 bg-neon/60 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 pointer-fine:block" />
    </motion.li>
  );
}
