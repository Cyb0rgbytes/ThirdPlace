"use client";

import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMAGES } from "@/lib/images";
import { STORY_PARAGRAPHS } from "@/lib/copy";

/**
 * The Room — editorial split.
 *
 * The two interior photographs drift in OPPOSITE directions, so they shear past
 * each other rather than sliding together. Copy arrives by mask wipe.
 */
export function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="mx-auto max-w-[88rem] px-5 py-(--spacing-section) sm:px-8"
    >
      <SectionHeading
        index="02"
        eyebrow="The Room"
        id="story-heading"
        title={
          <>
            A wall of books
            <br />
            nobody checks out.
          </>
        }
      />

      <div className="mt-16 grid gap-6 md:mt-24 md:grid-cols-12 md:gap-8">
        {/* Tall image, drifting up */}
        <div className="md:col-span-5">
          <ParallaxImage
            image={IMAGES.interiorBookshelf}
            distance={54}
            sizes="(max-width: 768px) 100vw, 40vw"
            quality={90}
            className="aspect-[4/5] rounded-(--radius-card)"
          />
        </div>

        {/* Copy */}
        <div className="flex flex-col justify-center md:col-span-7 md:pl-6">
          <div className="space-y-6">
            {STORY_PARAGRAPHS.map((p, i) => (
              <RevealText key={i} delay={i * 0.1}>
                <p className="text-lg leading-relaxed text-cream-dim">{p}</p>
              </RevealText>
            ))}
          </div>

          <Reveal delay={0.35} className="mt-10">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ink-line pt-8 sm:grid-cols-3">
              {[
                { k: "Opened", v: "Corniche Road" },
                { k: "Seats", v: "Indoor & terrace" },
                { k: "Wi-Fi", v: "Yes, and quiet" },
              ].map((item) => (
                <div key={item.k}>
                  <dt className="text-eyebrow text-cream-faint">{item.k}</dt>
                  <dd className="mt-2 text-sm text-cream">{item.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Wide image below, drifting down — the opposing motion */}
        <div className="md:col-span-12">
          <ParallaxImage
            image={IMAGES.interiorLounge}
            distance={-40}
            sizes="100vw"
            quality={90}
            className="mt-4 aspect-[16/9] rounded-(--radius-card) md:mt-10 md:aspect-[21/9]"
          />
        </div>
      </div>
    </section>
  );
}
