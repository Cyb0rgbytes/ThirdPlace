"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { ImageAsset } from "@/types";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * An image that drifts against the scroll.
 *
 * The scroll listener is scoped to this element's own ref — a page-level
 * progress value shared by six sections would recompute all of them every
 * frame. Only transform/opacity are animated, never layout properties.
 */
export function ParallaxImage({
  image,
  /** Vertical travel in px across the element's scroll range. Sign sets direction. */
  distance = 60,
  className,
  imageClassName,
  sizes,
  quality = 75,
  priority = false,
}: {
  image: ImageAsset;
  distance?: number;
  className?: string;
  imageClassName?: string;
  sizes: string;
  quality?: number;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        style={reduce ? undefined : { y }}
        // Slightly oversized so the drift never exposes an edge.
        className="relative h-[112%] w-full"
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          quality={quality}
          priority={priority}
          placeholder={image.blurDataURL ? "blur" : "empty"}
          blurDataURL={image.blurDataURL}
          className={`object-cover ${imageClassName ?? ""}`}
        />
      </motion.div>
    </div>
  );
}
