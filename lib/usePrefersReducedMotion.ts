"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * prefers-reduced-motion.
 *
 * Two hooks, because the distinction matters for hydration:
 *
 *   usePrefersReducedMotion()      — live value, correct from the first client
 *     render. Safe for deciding *animation* (a className, an inline style, a
 *     transition duration) because the markup SHAPE stays identical either way.
 *
 *   useReducedMotionAfterMount()   — same value, but always false until after
 *     hydration. Use it when the preference changes the DOM STRUCTURE (different
 *     element types, a different subtree). The server cannot know the
 *     preference, so branching structure on the live value throws a hydration
 *     mismatch; deferring the flip to an effect means both trees agree on the
 *     first pass and the swap lands one frame later.
 *
 * Framer's own useReducedMotion can report null for a beat before the query
 * resolves. That is fine for a fade and not fine for deciding whether Lenis
 * mounts at all — a flash of smooth scrolling is exactly what a motion
 * sensitive user asked not to get.
 */

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;
const getServerSnapshot = () => false;

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useReducedMotionAfterMount(): boolean {
  const live = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);

  // Runs after hydration, so the first committed tree always matches the HTML.
  useEffect(() => setMounted(true), []);

  return mounted && live;
}
