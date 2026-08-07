import { placeholderCount } from "@/lib/menu";
import { SITE } from "@/lib/site";

/**
 * Development-only reminder that the menu is sample data.
 *
 * Deliberately NOT shown in production: a "prices are placeholders" banner on a
 * live restaurant site reads as unfinished and undermines the whole design. The
 * owner still needs the reminder while editing, hence the dev gate.
 *
 * If you decide you DO want a public-facing note (e.g. "menu subject to
 * change"), write it as intentional copy in the section rather than flipping
 * this component on.
 */
export function PlaceholderNotice() {
  if (process.env.NODE_ENV !== "development") return null;
  if (!SITE.menuPricesArePlaceholder) return null;

  return (
    <div className="mt-10 rounded-(--radius-card) border border-amber/30 bg-amber/5 px-5 py-4">
      <p className="font-mono text-xs leading-relaxed tracking-[0.06em] text-amber">
        DEV ONLY · {placeholderCount} menu items still carry placeholder names
        and prices. Edit <span className="text-cream">lib/menu.ts</span>, then
        set <span className="text-cream">menuPricesArePlaceholder: false</span>{" "}
        in <span className="text-cream">lib/site.ts</span>. This notice never
        renders in production.
      </p>
    </div>
  );
}
