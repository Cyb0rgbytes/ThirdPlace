import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /**
     * Next 16 changed the default to [75] and SILENTLY downgrades any higher
     * value. This site is built on food photography, so 90 must be allowed
     * explicitly or every hero photo degrades with no warning.
     */
    qualities: [75, 90],
    formats: ["image/webp"],
  },
};

export default nextConfig;
