/**
 * Image manifest — intrinsic dimensions and blur placeholders.
 *
 * Dimensions were read from the real files with sharp; they must match the
 * files on disk or next/image will cause layout shift. The blurDataURLs are
 * 12px-wide WebP thumbnails generated once at build-prep time (never at
 * runtime — `placeholder="blur"` throws on non-imported images without one).
 *
 * If you replace a photo, regenerate its entry rather than editing by hand.
 */

import type { ImageAsset } from "@/types";

/**
 * NOTE ON THE HERO: hero-exterior.jpg is only 516x387 — the lowest-resolution
 * asset we have, and the one with the most visual responsibility. It is
 * deliberately presented behind a heavy scrim, a slight blur and a grain
 * overlay so it reads as atmosphere rather than as a soft photograph.
 * If a high-resolution exterior shot ever becomes available, drop it in at
 * the same path and the treatment can be dialled back in Hero.tsx.
 */
export const IMAGES = {
  heroExterior: {
    src: "/images/hero-exterior.jpg",
    width: 516,
    height: 387,
    alt: "The Third Place at dusk — a multicoloured neon sign reading 'third place' mounted on a white garden wall, beneath an arched colonnade strung with warm lights and framed by palm trees.",
    blurDataURL:
      "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADwAQCdASoMAAkAAwBSJYwCdADcrXACBAAA/niEGj5QyFA1DawxbIDqsJ82FUKdjgcDiEVx7L4pYSqqipkPO+zICKcSQAAA",
  },

  interiorBookshelf: {
    src: "/images/interior-bookshelf.webp",
    width: 960,
    height: 640,
    alt: "The café's reading room: a floor-to-ceiling grid of bookshelves against a burnt-orange wall, mismatched vintage chairs around wooden tables, and a slatted wood ceiling.",
    blurDataURL:
      "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAQAgCdASoMAAgAAwBSJbACdAEDeUMhb8IAAP7b6nmIKsyI+yP2lagYkrWJu0YAVvR5BWhkI/hsJ0Rpdn36PkKNQUVIbdXwrJ4vnN7WMp7C42Jqf4AAAA==",
  },

  interiorLounge: {
    src: "/images/interior-lounge.webp",
    width: 1920,
    height: 1280,
    alt: "A wider view of the café interior — bookshelves and a mustard-and-blue colour-blocked wall, pendant bulbs, deep lounge chairs and a chalkboard reading 'Smile'.",
    blurDataURL:
      "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAQAgCdASoMAAgAAwBSJbACdAYuvbY12uoAAPyMW5FtVxe2cp9Bv6lFUEB0tIu4GJCq5Jon8PnCeWrqEZDYGl+I9JXB77zRd5YHdgdwkdhZ67RXf13DrBFT+o2SeCAA",
  },

  coffeeCappuccino: {
    src: "/images/coffee-cappuccino.webp",
    width: 1920,
    height: 1280,
    alt: "A cappuccino dusted with cocoa beside an open bag of Ruby Coffee Company 100% arabica beans, roasted beans scattered across the table.",
    blurDataURL:
      "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADQAQCdASoMAAgAAwBSJbACdAYp5YaKAAD+2HGodKUA5Ew/FqkGWhV1/PRCD3MzLz8NxeHZkeRVX/SDuf6VB+tBV31rnNH6Pm331aWO3dJ+huAAAAA=",
  },

  breakfastEnglish: {
    src: "/images/breakfast-english.webp",
    width: 1920,
    height: 1280,
    alt: "A full breakfast on a coral plate — fried eggs, hash brown triangles, sautéed mushrooms, grilled tomato and cucumber — with orange juice, a basket of toast, filter coffee and miniature preserve jars.",
    blurDataURL:
      "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAQAgCdASoMAAgAAwBSJbACdAEeroA8sUsAAM4ozgVJLDx/Y8OQw4RCQCsZKixB+3+bgq10OAZthQdYO4oJUP+aLoTixBn9a2TVHUdpZjt3P2PtGGAAAA==",
  },

  breakfastPancakes: {
    src: "/images/breakfast-pancakes.webp",
    width: 1920,
    height: 1280,
    alt: "Three buttermilk pancakes with a jug of syrup and a bowl of berry compote, on a wooden table in front of a row of novels and a white ceramic owl.",
    blurDataURL:
      "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAQAgCdASoMAAgAAwBSJbACdADdloQxBHYAAOHlv+2bKWRjnVD6mrISzCg20EkgqqeSvEldB/sLAGRFbYvb/33YezCLfTjS3h+PyZe/mj4AAA==",
  },

  saladQuinoaBeet: {
    src: "/images/salad-quinoa-beet.webp",
    width: 960,
    height: 640,
    alt: "An overhead shot of a quinoa salad with roasted beetroot, mushrooms, frisée and pomegranate seeds, beside a halved pomegranate and white blossom.",
    blurDataURL:
      "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAAAQAgCdASoMAAgAAwBSJbACdAECpARU4BcAAP7rJBVj8QZ6YKUIbLMyIHGRpvI/zwn/Y9C0eEhOMpa03iU1GPopmA7DUlt6+5G9v8J+Xxlt+F4AAAA=",
  },

  saladCauliflower: {
    src: "/images/salad-cauliflower.webp",
    width: 1920,
    height: 1280,
    alt: "A cauliflower and romaine salad in a cream bowl with cherry tomatoes, green beans, walnuts and pomegranate, shot on dark wood beside a coil of rope.",
    blurDataURL:
      "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADwAQCdASoMAAgAAwBSJbACdAD7jxxpZYAA/oocVZ1TmtQxfhFMImId6/IRGpIdceHfI2DiaUuXyIhZjqF5BgtZzmK+OvyeZsxo0EQfKN1XGpldiAA=",
  },

  mainsChickenCouscous: {
    src: "/images/mains-chicken-couscous.webp",
    width: 1920,
    height: 1280,
    alt: "Chargrilled chicken breast fanned over couscous with roasted carrots and a red pepper sauce, on a coral-rimmed plate with a side of minted yoghurt.",
    blurDataURL:
      "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAQAgCdASoMAAgAAwBSJagCdAYstaR4U2IAAPwR15TzqvE+JJkfw3z2WH5j8bC73fRZmdKsCVbhuOGYwZd3dBvUYJcq+qQEUhRSUI7hw704X9xR3OiAAA==",
  },

  mezzeFalafel: {
    src: "/images/mezze-falafel.webp",
    width: 1920,
    height: 1280,
    alt: "Falafel and chargrilled flatbread on a coral-rimmed plate, with brass bowls of tahini, labneh drizzled in olive oil and tomato salsa on a brass stand.",
    blurDataURL:
      "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAACwAQCdASoMAAgAAwBSJbACdADZDuHgAP4W3xo6fqbUziNVdZqr3XYNXxNX9SwJON9NdaUrCqt5Wv9xfW5BgaBUSFuaR+hVze+J31J0GCMAAA==",
  },

  dessertTiramisu: {
    src: "/images/dessert-tiramisu.webp",
    width: 960,
    height: 640,
    alt: "Tiramisu layered in a clip-top glass jar with an orange rubber seal, served with ladyfinger biscuits, chocolate-coated coffee beans and a cup of espresso.",
    blurDataURL:
      "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAACwAQCdASoMAAgAAwBSJbACdADZkQoAAPzlabdlgUBer0oTS9cBIAogifM2ePwq3qQBKu63E3+4fPNHAE0Idbx5XmeyOal3uK2+4Ij9IAA=",
  },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof IMAGES;
