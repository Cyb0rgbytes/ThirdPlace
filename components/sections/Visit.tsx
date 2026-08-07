"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { IMAGES } from "@/lib/images";
import { SITE, groupedHours } from "@/lib/site";
import { useReducedMotionAfterMount } from "@/lib/usePrefersReducedMotion";

/**
 * Visit — address, hours, contact.
 *
 * NO GOOGLE MAPS IFRAME. An embed is roughly 900KB, sets third-party cookies
 * (which drags in consent obligations), and would undo the performance work on a
 * site whose entire proposition is polish. A drawn pin plus a deep link into the
 * Maps app does the same job for a few hundred bytes.
 */
export function Visit() {
  // Mount-gated: the ping rings are conditionally rendered, not just restyled.
  const reduce = useReducedMotionAfterMount();
  const hours = groupedHours();

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="relative overflow-hidden py-(--spacing-section)"
    >
      {/* Reprise of the hero photo, duotoned so it reads as an echo not a repeat. */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={IMAGES.heroExterior.src}
          alt=""
          fill
          sizes="100vw"
          quality={75}
          placeholder="blur"
          blurDataURL={IMAGES.heroExterior.blurDataURL}
          className="object-cover opacity-20 blur-[3px]"
        />
        <div className="absolute inset-0 bg-neon/8 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/88 to-ink" />
        <div className="grain absolute inset-0" />
      </div>

      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Visit"
          id="visit-heading"
          title={
            <>
              Villa T3.
              <br />
              On the Corniche.
            </>
          }
          intro="Between the water and the arcade, with the neon on after dark. Parking on the street, a terrace when the weather allows it."
        />

        <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-10">
          {/* ── The pin ─────────────────────────────────────────────────── */}
          <div className="md:col-span-5">
            <Reveal>
              <a
                href={SITE.maps.google}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-(--radius-card) border border-ink-line bg-ink-soft/60 p-8 transition-colors hover:border-neon/40"
              >
                <div className="relative flex h-40 items-center justify-center">
                  {/* Route hairline drawing in */}
                  <motion.svg
                    viewBox="0 0 220 120"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                  >
                    <motion.path
                      d="M8 96 C60 96 62 42 118 42 L150 42"
                      stroke="var(--color-cream-faint)"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                      initial={reduce ? undefined : { pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <text
                      x="6"
                      y="112"
                      className="fill-cream-faint font-mono"
                      style={{ fontSize: "9px", letterSpacing: "0.14em" }}
                    >
                      CORNICHE RD
                    </text>
                  </motion.svg>

                  {/* The pin: a dot with expanding rings */}
                  <span className="relative flex h-4 w-4 translate-x-[16%] -translate-y-[8%] items-center justify-center">
                    {!reduce && (
                      <>
                        <span className="animate-ping-ring absolute h-4 w-4 rounded-full border border-neon" />
                        <span
                          className="animate-ping-ring absolute h-4 w-4 rounded-full border border-neon"
                          style={{ animationDelay: "1.4s" }}
                        />
                      </>
                    )}
                    <span className="relative h-2.5 w-2.5 rounded-full bg-neon shadow-(--shadow-neon)" />
                  </span>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.14em] text-amber">
                    {SITE.address.plusCode}
                  </span>
                  <span className="text-xs text-cream-faint transition-colors group-hover:text-cream">
                    Open in Maps ↗
                  </span>
                </div>
              </a>
            </Reveal>
          </div>

          {/* ── Details ─────────────────────────────────────────────────── */}
          <div className="md:col-span-7 md:pl-6">
            <Reveal>
              <h3 className="text-eyebrow text-cream-faint">Address</h3>
              <address className="mt-4 font-display text-2xl leading-snug text-cream not-italic">
                {SITE.address.villa}
                <br />
                {SITE.address.street}
                <br />
                {SITE.address.city}
              </address>
            </Reveal>

            <Reveal delay={0.1} className="mt-12">
              <h3 className="text-eyebrow text-cream-faint">Hours</h3>
              {SITE.hoursArePlaceholder && (
                <p className="mt-3 font-mono text-[0.6875rem] leading-relaxed tracking-[0.08em] text-amber/80">
                  Please call to confirm today&rsquo;s hours.
                </p>
              )}
              <dl className="mt-4 divide-y divide-ink-line border-t border-ink-line">
                {hours.map((h) => (
                  <div
                    key={h.days}
                    className="flex items-baseline justify-between gap-6 py-3.5"
                  >
                    <dt className="font-mono text-xs tracking-[0.12em] text-cream-dim uppercase">
                      {h.days}
                    </dt>
                    <dd className="flex items-baseline gap-3">
                      {h.note && (
                        <span className="font-mono text-[0.625rem] tracking-[0.12em] text-neon uppercase">
                          {h.note}
                        </span>
                      )}
                      <span className="font-mono text-sm text-cream">
                        {h.open} – {h.close}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.2} className="mt-12">
              <h3 className="text-eyebrow text-cream-faint">Reach us</h3>
              <ul className="mt-5 space-y-4">
                {[
                  { label: SITE.phone.display, href: SITE.phone.href, ext: false },
                  { label: "Instagram", href: SITE.social.instagram, ext: true },
                  { label: "Facebook", href: SITE.social.facebook, ext: true },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      {...(link.ext
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group inline-flex items-baseline gap-3 font-display text-2xl text-cream"
                    >
                      <span className="relative">
                        {link.label}
                        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-neon transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                      </span>
                      {link.ext && (
                        <span
                          aria-hidden="true"
                          className="text-sm text-cream-faint"
                        >
                          ↗
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
