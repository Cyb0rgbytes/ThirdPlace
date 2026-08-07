import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — ${SITE.tagline}, Abu Dhabi`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The share card.
 *
 * ImageResponse cannot use next/font loaders, so this deliberately sticks to
 * generic families rather than fetching font binaries at build time — the card
 * is a solid dark composition where the cup mark, not the typeface, carries the
 * brand. The mark is inlined as SVG using the same measured geometry as
 * LogoMark.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A0A0B",
          backgroundImage:
            "radial-gradient(circle at 50% 34%, rgba(234,100,74,0.20) 0%, rgba(10,10,11,0) 58%)",
        }}
      >
        <svg width="188" height="138" viewBox="0 -1.5 118.7 87" fill="none">
          <path
            d="M28.2 0 H85.2 A51.14 51.14 0 0 1 116.8 18.36 M28.2 0 A51.14 51.14 0 0 0 18.28 18.36"
            stroke="#F4EDE4"
            strokeWidth="2.6"
          />
          <path
            d="M18.28 18.36 A51.14 51.14 0 1 0 116.8 18.36 Z"
            fill="#F4EDE4"
          />
          <path
            d="M78.03 34.75 L90.49 22.95 A15.41 15.41 0 1 1 90.49 46.55 Z M110.81 34.75 A10.49 10.49 0 1 0 89.83 34.75 A10.49 10.49 0 1 0 110.81 34.75 Z"
            fill="#EA644A"
            fillRule="evenodd"
          />
          <path d="M15.74 77.04 H98.35" stroke="#F4EDE4" strokeWidth="2.62" />
          <path d="M15.74 83.27 H98.35" stroke="#F4EDE4" strokeWidth="2.62" />
        </svg>

        <div
          style={{
            marginTop: 46,
            fontSize: 78,
            letterSpacing: "-0.02em",
            color: "#EA644A",
            fontWeight: 600,
          }}
        >
          THE THIRD PLACE
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 24,
            letterSpacing: "0.28em",
            color: "#F4EDE4",
            textTransform: "uppercase",
          }}
        >
          {SITE.tagline}
        </div>

        {/* Satori requires explicit display on any node with >1 child, and
            interpolating several values makes this multi-child. */}
        <div
          style={{
            display: "flex",
            marginTop: 48,
            fontSize: 19,
            letterSpacing: "0.16em",
            color: "#8A8378",
          }}
        >
          {`${SITE.address.villa} · ${SITE.address.street} · ${SITE.address.city}`}
        </div>
      </div>
    ),
    size,
  );
}
