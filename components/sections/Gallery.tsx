"use client";

import Image from "next/image";
import { Marquee } from "@/components/ui/Marquee";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookShelf } from "./BookShelf";
import { GALLERY_ROW_ONE, GALLERY_ROW_TWO } from "@/lib/gallery";
import type { ImageAsset } from "@/types";

function Tile({ image }: { image: ImageAsset }) {
  return (
    <div className="relative h-44 w-64 shrink-0 overflow-hidden rounded-(--radius-card) sm:h-56 sm:w-80">
      <Image
        src={image.src}
        /* Decorative repeat: these photos already carry descriptive alt text in
           the menu, so re-reading it here would just be noise. The region is
           labelled instead. */
        alt=""
        fill
        sizes="(max-width: 640px) 45vw, 22vw"
        quality={75}
        placeholder={image.blurDataURL ? "blur" : "empty"}
        blurDataURL={image.blurDataURL}
        className="object-cover"
      />
    </div>
  );
}

/**
 * Gallery — two marquee rows running opposite ways, coupled to scroll velocity
 * so they accelerate with the page and briefly reverse when you scroll up.
 *
 * Mobile drops to a single row with velocity coupling off: touch scroll velocity
 * is spiky enough that the coupling reads as a glitch rather than as momentum.
 */
export function Gallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="overflow-hidden py-(--spacing-section)"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="The Gallery"
          id="gallery-heading"
          title="Proof, mostly edible."
        />
      </div>

      <div
        role="group"
        aria-label="Photographs of food and the café interior"
        className="mt-14 space-y-5 md:mt-20"
      >
        <Marquee duration={44}>
          {GALLERY_ROW_ONE.map((img) => (
            <Tile key={img.src} image={img} />
          ))}
        </Marquee>

        {/* Second row: desktop only, opposite direction. */}
        <div className="hidden md:block">
          <Marquee duration={52} reverse>
            {GALLERY_ROW_TWO.map((img) => (
              <Tile key={img.src} image={img} />
            ))}
          </Marquee>
        </div>
      </div>

      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <BookShelf />
      </div>
    </section>
  );
}
