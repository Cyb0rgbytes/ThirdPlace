import type { MenuCategory } from "@/types";
import { IMAGES } from "@/lib/images";

/* ═══════════════════════════════════════════════════════════════════════════
 *  ⚠️  PLACEHOLDER MENU DATA  —  EDIT THIS FILE TO UPDATE THE MENU  ⚠️
 * ═══════════════════════════════════════════════════════════════════════════
 *
 *  Every `name`, `description` and `price` below is INVENTED for layout
 *  purposes. None of it reflects the real Third Place menu.
 *
 *  TO GO LIVE
 *    1. Replace the names, descriptions and prices with the real menu.
 *    2. Set `isPlaceholder: false` on each item you have corrected.
 *    3. When every item is corrected, set `menuPricesArePlaceholder: false`
 *       in lib/site.ts. That removes the "sample menu" notice from the site.
 *
 *  RULES
 *    • `price` is a NUMBER in AED. Write 24 — not "24 AED", not 24.00.
 *      Prices render through formatPrice(); never hand-format them.
 *    • Add or remove items freely. Keep every `id` unique and lowercase-kebab.
 *    • Do NOT rename the five category `id`s without also updating
 *      types/index.ts (CategoryId).
 *    • Category photos come from lib/images.ts. To use a different photo,
 *      point `hero` at another entry there — don't inline a path, or you
 *      lose the dimensions and blur placeholder and get layout shift.
 * ═══════════════════════════════════════════════════════════════════════════ */

export const MENU: MenuCategory[] = [
  {
    id: "coffee",
    label: "Coffee",
    labelAr: "قهوة",
    blurb:
      "Ruby Coffee Company arabica, roasted for the cup and pulled to order.",
    hero: IMAGES.coffeeCappuccino,
    items: [
      {
        id: "espresso",
        name: "Espresso",
        nameAr: "إسبريسو",
        description: "Double shot. Dense, sweet, a long finish.",
        price: 16,
        isPlaceholder: true,
        tags: ["signature"],
      },
      {
        id: "flat-white",
        name: "Flat White",
        nameAr: "فلات وايت",
        description: "Ristretto base under thin, glossy microfoam.",
        price: 22,
        isPlaceholder: true,
      },
      {
        id: "cappuccino",
        name: "Cappuccino",
        nameAr: "كابتشينو",
        description: "The classic proportion, dusted with cocoa.",
        price: 22,
        isPlaceholder: true,
      },
      {
        id: "pour-over",
        name: "Pour Over",
        description:
          "Single origin, brewed by hand. Ask what is on the shelf today.",
        price: 28,
        isPlaceholder: true,
        tags: ["signature"],
      },
      {
        id: "spanish-latte",
        name: "Spanish Latte",
        description: "Condensed milk, espresso, a pinch of salt.",
        price: 25,
        isPlaceholder: true,
      },
      {
        id: "karak",
        name: "Karak Chai",
        nameAr: "كرك",
        description: "Cardamom, saffron, evaporated milk. Brewed slow.",
        price: 12,
        isPlaceholder: true,
      },
      {
        id: "iced-filter",
        name: "Iced Filter",
        description: "Brewed long, chilled fast, served black over ice.",
        price: 20,
        isPlaceholder: true,
      },
    ],
  },

  {
    id: "breakfast",
    label: "Breakfast",
    labelAr: "فطور",
    blurb: "Served from open until close, because mornings are a state of mind.",
    hero: IMAGES.breakfastEnglish,
    items: [
      {
        id: "full-breakfast",
        name: "The Third Place Breakfast",
        description:
          "Two eggs any style, hash browns, mushrooms, grilled tomato, toast and preserves.",
        price: 52,
        isPlaceholder: true,
        tags: ["signature"],
      },
      {
        id: "buttermilk-pancakes",
        name: "Buttermilk Pancakes",
        description: "Three stacked, with berry compote and maple.",
        price: 42,
        isPlaceholder: true,
        tags: ["vegetarian"],
      },
      {
        id: "shakshuka",
        name: "Shakshuka",
        nameAr: "شكشوكة",
        description:
          "Eggs baked in spiced tomato and pepper, with warm flatbread.",
        price: 46,
        isPlaceholder: true,
        tags: ["vegetarian", "spicy"],
      },
      {
        id: "avocado-toast",
        name: "Avocado on Sourdough",
        description: "Smashed avocado, chilli, lemon, dukkah.",
        price: 44,
        isPlaceholder: true,
        tags: ["vegan"],
      },
      {
        id: "balaleet",
        name: "Balaleet",
        nameAr: "بلاليط",
        description:
          "Sweet vermicelli with cardamom and rose, under a thin omelette.",
        price: 34,
        isPlaceholder: true,
        tags: ["vegetarian"],
      },
      {
        id: "granola-bowl",
        name: "Granola & Labneh",
        description: "House granola, whipped labneh, date syrup, pomegranate.",
        price: 38,
        isPlaceholder: true,
        tags: ["vegetarian"],
      },
    ],
  },

  {
    id: "salads",
    label: "Salads",
    labelAr: "سلطات",
    blurb: "Built to be eaten slowly, over a long chapter.",
    hero: IMAGES.saladQuinoaBeet,
    items: [
      {
        id: "quinoa-beet",
        name: "Quinoa & Roast Beet",
        description:
          "Tricolour quinoa, roasted beetroot, frisée, pomegranate, citrus dressing.",
        price: 48,
        isPlaceholder: true,
        tags: ["vegan", "gluten-free", "signature"],
      },
      {
        id: "cauliflower-crunch",
        name: "Cauliflower Crunch",
        description:
          "Charred cauliflower, romaine, green beans, walnuts, tahini yoghurt.",
        price: 46,
        isPlaceholder: true,
        tags: ["vegetarian"],
      },
      {
        id: "fattoush",
        name: "Fattoush",
        nameAr: "فتوش",
        description: "Sumac, crisp bread, tomato, mint, pomegranate molasses.",
        price: 38,
        isPlaceholder: true,
        tags: ["vegan"],
      },
      {
        id: "burrata-tomato",
        name: "Burrata & Heirloom Tomato",
        description: "Basil oil, aged balsamic, toasted sourdough.",
        price: 56,
        isPlaceholder: true,
        tags: ["vegetarian"],
      },
      {
        id: "chicken-caesar",
        name: "Grilled Chicken Caesar",
        description: "Cos, parmesan crisp, anchovy dressing, soft egg.",
        price: 52,
        isPlaceholder: true,
      },
    ],
  },

  {
    id: "mains",
    label: "Mains",
    labelAr: "أطباق رئيسية",
    blurb: "Plates for the hours that turn into evening.",
    hero: IMAGES.mainsChickenCouscous,
    items: [
      {
        id: "chargrilled-chicken",
        name: "Chargrilled Chicken & Couscous",
        description:
          "Marinated breast, roasted carrot, red pepper sauce, minted yoghurt.",
        price: 68,
        isPlaceholder: true,
        tags: ["signature"],
      },
      {
        id: "mezze-platter",
        name: "Mezze & Falafel",
        nameAr: "مازة",
        description:
          "Falafel, hummus, labneh, tomato salsa, chargrilled flatbread.",
        price: 62,
        isPlaceholder: true,
        tags: ["vegetarian"],
      },
      {
        id: "lamb-kofta",
        name: "Lamb Kofta",
        nameAr: "كفتة",
        description: "Spiced mince skewers, freekeh, charred onion, sumac.",
        price: 74,
        isPlaceholder: true,
        tags: ["spicy"],
      },
      {
        id: "seabass",
        name: "Pan-Seared Seabass",
        description: "Saffron potato, fennel, preserved lemon butter.",
        price: 86,
        isPlaceholder: true,
      },
      {
        id: "truffle-mushroom-pasta",
        name: "Truffle Mushroom Linguine",
        description: "Wild mushrooms, cream, parmesan, black truffle.",
        price: 64,
        isPlaceholder: true,
        tags: ["vegetarian"],
      },
      {
        id: "wagyu-slider",
        name: "Wagyu Sliders",
        description: "Three, with aged cheddar, pickle and burnt onion jam.",
        price: 72,
        isPlaceholder: true,
        tags: ["new"],
      },
    ],
  },

  {
    id: "desserts",
    label: "Desserts",
    labelAr: "حلويات",
    blurb: "The reason to order one more coffee.",
    hero: IMAGES.dessertTiramisu,
    items: [
      {
        id: "tiramisu-jar",
        name: "Tiramisu in a Jar",
        description:
          "Mascarpone, espresso-soaked savoiardi, chocolate-coated beans.",
        price: 36,
        isPlaceholder: true,
        tags: ["signature"],
      },
      {
        id: "date-pudding",
        name: "Date & Toffee Pudding",
        description: "Warm, with clotted cream and a salted toffee sauce.",
        price: 38,
        isPlaceholder: true,
        tags: ["vegetarian"],
      },
      {
        id: "basbousa",
        name: "Basbousa",
        nameAr: "بسبوسة",
        description: "Semolina cake, orange blossom syrup, pistachio.",
        price: 30,
        isPlaceholder: true,
        tags: ["vegetarian"],
      },
      {
        id: "affogato",
        name: "Affogato",
        description: "Vanilla bean gelato drowned in a fresh double shot.",
        price: 28,
        isPlaceholder: true,
      },
      {
        id: "chocolate-tart",
        name: "Dark Chocolate Tart",
        description: "70% ganache, sea salt, crème fraîche.",
        price: 34,
        isPlaceholder: true,
      },
    ],
  },
];

/** The one place a price becomes a string. */
export function formatPrice(price: number, currency = "AED"): string {
  return `${currency} ${price.toFixed(0)}`;
}

/** How many prices are still invented — drives the development notice. */
export const placeholderCount = MENU.reduce(
  (n, c) => n + c.items.filter((i) => i.isPlaceholder).length,
  0,
);
