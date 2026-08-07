"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { LogoLockup } from "@/components/brand/LogoLockup";
import { MobileNav } from "./MobileNav";
import { NAV_LINKS, SITE } from "@/lib/site";

const HEADER_OFFSET = -88;

/**
 * Sticky header: transparent over the hero, then a blurred bar once scrolled.
 *
 * The scrolled flag is set through useMotionValueEvent with an equality guard,
 * NOT by subscribing state to scrollY. Calling setState on every scroll frame
 * would re-render the header ~60x/second for a boolean that changes twice.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > 80;
    if (next !== scrolled) setScrolled(next);
  });

  /**
   * Anchor navigation has to work on both paths: Lenis animates when it is
   * mounted, and native anchor behaviour (plus scroll-margin-top from the base
   * layer) takes over when reduced motion has bypassed it.
   */
  const handleAnchor =
    (href: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (!lenis) return; // let the browser do it
      event.preventDefault();
      lenis.scrollTo(href, { offset: HEADER_OFFSET });
    };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
        scrolled
          ? "border-b border-ink-line bg-ink/72 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[88rem] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={handleAnchor("#top")}
          aria-label={`${SITE.name} — home`}
          className="shrink-0"
        >
          <LogoLockup size="sm" />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleAnchor(link.href)}
                  className="group relative text-xs font-medium tracking-[0.14em] text-cream-dim uppercase transition-colors hover:text-cream"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-neon transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={SITE.phone.href}
            className="hidden font-mono text-xs tracking-[0.1em] text-cream transition-colors hover:text-neon-bright lg:block"
          >
            {SITE.phone.display}
          </a>
          <MobileNav onNavigate={handleAnchor} />
        </div>
      </div>
    </motion.header>
  );
}
