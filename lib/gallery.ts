import { IMAGES } from "./images";
import type { BookSpine, ImageAsset } from "@/types";

/**
 * Gallery rows.
 *
 * These photographs also appear in the menu with descriptive alt text, so here
 * they are decorative repeats: the images carry alt="" (applied at render) and
 * the region is labelled instead. Repeating a full description twice is noise
 * for a screen-reader user, not extra help.
 */

export const GALLERY_ROW_ONE: ImageAsset[] = [
  IMAGES.breakfastPancakes,
  IMAGES.coffeeCappuccino,
  IMAGES.mezzeFalafel,
  IMAGES.saladQuinoaBeet,
  IMAGES.dessertTiramisu,
];

export const GALLERY_ROW_TWO: ImageAsset[] = [
  IMAGES.saladCauliflower,
  IMAGES.breakfastEnglish,
  IMAGES.interiorBookshelf,
  IMAGES.mainsChickenCouscous,
  IMAGES.interiorLounge,
];

/**
 * The shelf.
 *
 * The first three are books actually visible in the café photographs
 * (breakfast-pancakes.webp and mezze-falafel.webp); the rest continue the
 * reading-room theme. Spine colours are drawn from the interior palette.
 */
export const BOOKS: BookSpine[] = [
  { title: "Eat Pray Love", author: "Elizabeth Gilbert", color: "#C9962F", ink: "#1A1206" },
  { title: "The Kite Runner", author: "Khaled Hosseini", color: "#2E3D49", ink: "#F4EDE4" },
  { title: "A Thousand Splendid Suns", author: "Khaled Hosseini", color: "#EA644A", ink: "#1A0A06" },
  { title: "The Catcher in the Rye", author: "J. D. Salinger", color: "#7A93A8", ink: "#0A0F13" },
  { title: "Little Women", author: "Louisa May Alcott", color: "#F2A33C", ink: "#1A1206" },
  { title: "The Great Good Place", author: "Ray Oldenburg", color: "#F4EDE4", ink: "#0A0A0B" },
  { title: "Invisible Cities", author: "Italo Calvino", color: "#3A2A1E", ink: "#F4EDE4" },
  { title: "The Prophet", author: "Kahlil Gibran", color: "#5B6E4A", ink: "#F4EDE4" },
];
