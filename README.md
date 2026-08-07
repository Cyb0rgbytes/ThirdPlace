# The Third Place — Café Website

A single-page site for **The Third Place**, a community café on the Abu Dhabi Corniche.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Motion (Framer Motion 13) and Lenis smooth scroll.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

---

## ⚠️ Before this goes live

Three things in the site are **placeholder content** and need real values. Both live in `lib/`, and both are heavily commented.

### 1. The menu — `lib/menu.ts`

Every item name, description and price is invented for layout purposes.

1. Replace the names, descriptions and prices with the real menu.
2. Set `isPlaceholder: false` on each item you correct.
3. When all of them are done, set `menuPricesArePlaceholder: false` in `lib/site.ts`.

Rules that matter:

- `price` is a **number** in AED. Write `24`, not `"24 AED"` and not `24.00`. Formatting happens once, in `formatPrice()`.
- Keep every `id` unique and lowercase-kebab.
- Don't rename the five category `id`s without also updating `CategoryId` in `types/index.ts`.
- Category photos come from `lib/images.ts`. Point `hero` at an entry there rather than inlining a path — the entries carry the dimensions and blur placeholder that prevent layout shift.

A development-only notice appears above the menu while placeholders remain. It never renders in production, by design: a "sample prices" banner on a live restaurant site reads as unfinished.

### 2. The opening hours — `lib/site.ts`

The hours are plausible guesses, not real. They are also published as structured data to Google, so **wrong hours here means wrong hours in search results**. Edit the `hours` array, then set `hoursArePlaceholder: false` to remove the "call to confirm" line from the Visit section.

### 3. The domain — `lib/site.ts`

`url` is set to `https://thethirdplace.ae`. Update it to the real domain; it drives the canonical URL, the sitemap and the share card.

---

## Optional improvements worth making

**A vector logo.** `public/logo.png` *is* transparent (86.7% of its pixels), so there was no white box to defeat — but its artwork is `#181717`, which is **1.11:1** against this site's `#0A0A0B` canvas. On a dark background the cup is effectively invisible and only the orange handle survives. The mark has therefore been redrawn as inline SVG in `components/brand/LogoMark.tsx`, traced from the PNG's measured pixel geometry (row/column scans, not eyeballing) and visually diffed against the original. That version is crisp at any size, recolours via `currentColor`, and can animate — which is what makes the hero draw-on possible. If the original vector turns up it would make the favicon and the Arabic wordmark exact, but the trace is faithful.

The brand orange in the design tokens (`#EA644A`) was **sampled from the logo's own pixels**, not guessed. Don't round it to a tidier hex.

**A high-resolution exterior photograph.** `hero-exterior.jpg` is only 516×387 — the lowest-resolution asset carrying the most visual weight. It's presented deliberately as atmosphere (heavy scrim, slight blur, grain, slow drift) so the softness reads as mood. A larger shot would let that treatment be dialled back; see the note at the top of `components/sections/Hero.tsx`.

**A favicon.** `app/favicon.ico` is still the Next.js default. Replacing it with the cup mark would finish the identity.

---

## Structure

```
app/
  layout.tsx            fonts, metadata, JSON-LD, chrome
  page.tsx              composes the seven sections (server component)
  globals.css           the whole design system — tokens, keyframes, base layer
  opengraph-image.tsx   the share card
components/
  brand/                LogoMark (traced SVG), LogoLockup, NeonText
  layout/               Header, MobileNav, Footer, ScrollProgressCup
  menu/                 CategoryRail, CategoryPanel, MenuItemRow, PlaceholderNotice
  providers/            SmoothScroll (Lenis)
  sections/             Hero, ThirdPlaceNarrative, Story, Menu, Gallery,
                        BookShelf, Ritual, Visit
  ui/                   Reveal, RevealText, DrawLine, SectionHeading,
                        ParallaxImage, Marquee
lib/
  site.ts               café details + hours ⚠️
  menu.ts               menu data ⚠️
  images.ts             image manifest: dimensions + blur placeholders
  copy.ts               long-form section copy
  gallery.ts            gallery rows + book spines
  usePrefersReducedMotion.ts
types/index.ts
```

### Design system

All colour, type, easing and animation tokens live in the `@theme` block in `app/globals.css`. Tailwind v4 needs no config file. Contrast ratios in the comments there were computed against the canvas colour, not estimated — the notes about which colours are safe at which sizes are load-bearing, not decorative.

The brand orange `#EA644A` was sampled from the logo's own pixels.

### Notes for whoever works on this next

- **Lenis owns scrolling.** Don't add `scroll-behavior: smooth` to CSS or `data-scroll-behavior` to `<html>`.
- **`images.qualities: [75, 90]` in `next.config.ts` is required.** Next 16 defaults to `[75]` and *silently* downgrades anything higher, which would quietly degrade all the food photography.
- **Framer Motion v13 is the `motion` package**, imported from `motion/react`. `framer-motion` is the legacy alias.
- **Reduced motion is handled per-animation**, not globally. The pinned narrative section swaps to a real static grid rather than just freezing — otherwise it would leave 300vh of empty scrolling. `useReducedMotion` doesn't disable Lenis, so `SmoothScroll` bypasses it explicitly.
- Hover affordances are gated behind the `pointer-fine:` variant so touch devices never get unreachable states.
