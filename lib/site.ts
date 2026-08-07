import type { SiteConfig } from "@/types";

/* ═══════════════════════════════════════════════════════════════════════════
 *  SITE CONFIGURATION — the single source of truth for café details.
 *
 *  The address, phone and social links below are REAL and verified.
 *  The OPENING HOURS are ⚠️ PLACEHOLDER — see the note on `hours`.
 *
 *  This object feeds the page metadata, the Visit section AND the JSON-LD
 *  structured data Google reads. Change a detail here and it changes
 *  everywhere; there is deliberately nowhere else to edit it.
 * ═══════════════════════════════════════════════════════════════════════════ */

export const SITE: SiteConfig = {
  name: "The Third Place",
  nameAr: "ذا ثيرد بلايس كافيه",
  tagline: "A Community Café",
  description:
    "A community café on the Abu Dhabi Corniche. Specialty coffee, all-day breakfast and a room lined with books — somewhere between home and work, kept for whoever needs it.",
  // Update this when the real domain is live; it drives canonical URLs + OG.
  url: "https://thethirdplace.ae",

  address: {
    villa: "Villa T3",
    street: "Corniche Road",
    city: "Abu Dhabi",
    country: "United Arab Emirates",
    plusCode: "F89P+MP",
  },

  phone: {
    display: "02 681 1877",
    href: "tel:+97126811877",
  },

  maps: {
    google:
      "https://www.google.com/maps/search/?api=1&query=F89P%2BMP%20Abu%20Dhabi",
  },

  social: {
    instagram: "https://www.instagram.com/thirdplaceuae",
    facebook: "https://www.facebook.com/TheThirdPlaceuae",
  },

  /* ⚠️ PLACEHOLDER OPENING HOURS ⚠️
   * ------------------------------------------------------------------
   * These are plausible Abu Dhabi café hours, NOT the real ones.
   * They are also published as structured data to Google, so wrong hours
   * here means wrong hours in search results.
   *
   * TO CORRECT: edit the times below, then set
   * `hoursArePlaceholder: false` to remove the on-page notice.
   * ------------------------------------------------------------------ */
  hours: [
    { day: "Sunday", open: "07:30", close: "23:00" },
    { day: "Monday", open: "07:30", close: "23:00" },
    { day: "Tuesday", open: "07:30", close: "23:00" },
    { day: "Wednesday", open: "07:30", close: "23:00" },
    { day: "Thursday", open: "07:30", close: "01:00", note: "Late" },
    { day: "Friday", open: "07:30", close: "01:00", note: "Late" },
    { day: "Saturday", open: "07:30", close: "01:00", note: "Late" },
  ],

  menuPricesArePlaceholder: true,
  hoursArePlaceholder: true,

  currency: { code: "AED" },
};

/** Groups consecutive days with identical hours: "Sun – Wed", "Thu – Sat". */
export function groupedHours() {
  const short = (d: string) => d.slice(0, 3);
  const groups: { days: string; open: string; close: string; note?: string }[] =
    [];

  for (const h of SITE.hours) {
    const last = groups.at(-1);
    if (last && last.open === h.open && last.close === h.close) {
      last.days = `${last.days.split(" – ")[0]} – ${short(h.day)}`;
    } else {
      groups.push({
        days: short(h.day),
        open: h.open,
        close: h.close,
        note: h.note,
      });
    }
  }
  return groups;
}

/** Schema.org opening hours, e.g. "Su-We 07:30-23:00". */
export function openingHoursSpecification() {
  const dayMap: Record<string, string> = {
    Sunday: "Sunday",
    Monday: "Monday",
    Tuesday: "Tuesday",
    Wednesday: "Wednesday",
    Thursday: "Thursday",
    Friday: "Friday",
    Saturday: "Saturday",
  };
  return SITE.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: `https://schema.org/${dayMap[h.day]}`,
    opens: h.open,
    closes: h.close,
  }));
}

export const NAV_LINKS = [
  { href: "#third-place", label: "The Idea" },
  { href: "#story", label: "The Room" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
] as const;
