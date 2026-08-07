"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NAV_LINKS, SITE } from "@/lib/site";

/**
 * Full-screen mobile navigation.
 *
 * Handles the parts that are easy to skip and obvious when missing: focus moves
 * into the panel on open and back to the trigger on close, Escape dismisses,
 * body scroll locks, and the panel is a labelled dialog.
 */
export function MobileNav({
  onNavigate,
}: {
  onNavigate: (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus into the panel so the next Tab lands on a nav link.
    panelRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="flex h-10 w-10 items-center justify-center md:hidden"
      >
        <span className="sr-only">Open navigation</span>
        <span aria-hidden="true" className="flex flex-col gap-[5px]">
          <span className="block h-px w-6 bg-cream" />
          <span className="block h-px w-6 bg-cream" />
          <span className="block h-px w-4 bg-neon" />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-100 flex flex-col bg-ink/98 backdrop-blur-lg md:hidden"
          >
            <div className="flex h-20 items-center justify-end px-5">
              <button
                type="button"
                onClick={close}
                className="flex h-10 w-10 items-center justify-center text-cream"
              >
                <span className="sr-only">Close navigation</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M5 5l14 14M19 5L5 19" />
                </svg>
              </button>
            </div>

            <nav aria-label="Primary" className="flex-1 px-7 pt-6">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.08 + i * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => {
                        onNavigate(link.href)(e);
                        close();
                      }}
                      className="block border-b border-ink-line py-5 font-display text-3xl text-cream"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="px-7 pb-10">
              <a
                href={SITE.phone.href}
                className="font-mono text-sm tracking-[0.1em] text-neon-bright"
              >
                {SITE.phone.display}
              </a>
              <p className="mt-2 text-sm text-cream-faint">
                {SITE.address.villa}, {SITE.address.street}
                <br />
                {SITE.address.city}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
