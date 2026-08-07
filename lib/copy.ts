import { SITE } from "./site";

/** Long-form section copy, kept out of the components. */

export const NARRATIVE_BEATS = [
  {
    ordinal: "First",
    word: "HOME",
    line: "Where you are known. Where you are also on duty — the washing, the bills, the people who need you.",
  },
  {
    ordinal: "Second",
    word: "WORK",
    line: "Where you are useful. Where you are measured, and where the day belongs to somebody else.",
  },
  {
    ordinal: "Third",
    word: "HERE",
    line: "Where you are neither resident nor employee. No one is waiting on you. You are simply a regular.",
  },
] as const;

export const NARRATIVE_INTRO =
  "Sociologists have a name for the place that is not your home and not your job — the third place. The corner where a city actually meets itself.";

export const NARRATIVE_CLOSE = `${SITE.address.villa}, ${SITE.address.street}.`;

export const STORY_PARAGRAPHS = [
  "We built a room, then filled it with the things that make people stay: a wall of books nobody checks out, chairs that do not match, light warm enough to read by after dark.",
  "The coffee is specialty and the kitchen runs all day, but neither is really the point. The point is that you can arrive alone, take a table, and belong there for as long as you like.",
  "Some people come for a flat white and twenty minutes. Some settle in with a laptop until the light goes. Both are correct.",
] as const;

export const RITUAL_BEATS = [
  {
    label: "The bean",
    text: "Ruby Coffee Company · 100% Arabica, roasted for the cup rather than the shelf.",
  },
  {
    label: "The shot",
    text: "Extracted, not rushed. Dialled in each morning and again when the weather turns.",
  },
  {
    label: "The room",
    text: "Served in a place that would rather you stayed than turned the table.",
  },
] as const;
