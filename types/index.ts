export type CategoryId =
  | "coffee"
  | "breakfast"
  | "salads"
  | "mains"
  | "desserts";

export type DietaryTag =
  | "vegan"
  | "vegetarian"
  | "gluten-free"
  | "spicy"
  | "signature"
  | "new";

export interface ImageAsset {
  src: string;
  /** Descriptive alt text. Never begins with "Image of" / "Photo of". */
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  /** Optional Arabic name — rendered with lang="ar" dir="rtl". */
  nameAr?: string;
  description: string;
  /**
   * Price in AED as a NUMBER. Write 24, never "24 AED" or "24.00".
   * Formatting happens once, in formatPrice().
   */
  price: number;
  /** true = this value is invented and must be replaced before launch. */
  isPlaceholder: boolean;
  tags?: DietaryTag[];
}

export interface MenuCategory {
  id: CategoryId;
  label: string;
  labelAr: string;
  /** One-line editorial blurb shown above the item list. */
  blurb: string;
  hero: ImageAsset;
  items: MenuItem[];
}

export interface DayHours {
  day: string;
  open: string;
  close: string;
  note?: string;
}

export interface SiteConfig {
  name: string;
  nameAr: string;
  tagline: string;
  description: string;
  url: string;
  address: {
    villa: string;
    street: string;
    city: string;
    country: string;
    plusCode: string;
  };
  phone: { display: string; href: string };
  maps: { google: string };
  social: { instagram: string; facebook: string };
  hours: DayHours[];
  /** ⚠️ Flip to false once every real price is in place. Drives PlaceholderNotice. */
  menuPricesArePlaceholder: boolean;
  /** ⚠️ Flip to false once the real opening hours are in place. */
  hoursArePlaceholder: boolean;
  currency: { code: "AED" };
}

export interface BookSpine {
  title: string;
  author: string;
  /** Any CSS colour — the spine's cloth. */
  color: string;
  /** Text colour that sits on `color` with adequate contrast. */
  ink: string;
}
