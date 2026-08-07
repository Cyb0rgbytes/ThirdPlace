import { Hero } from "@/components/sections/Hero";
import { ThirdPlaceNarrative } from "@/components/sections/ThirdPlaceNarrative";
import { Story } from "@/components/sections/Story";
import { Menu } from "@/components/sections/Menu";
import { Gallery } from "@/components/sections/Gallery";
import { Ritual } from "@/components/sections/Ritual";
import { Visit } from "@/components/sections/Visit";

/**
 * A server component that only composes. All interactivity lives in the leaf
 * sections, so the client boundary stays as low in the tree as possible.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <ThirdPlaceNarrative />
      <Story />
      <Menu />
      <Gallery />
      <Ritual />
      <Visit />
    </>
  );
}
