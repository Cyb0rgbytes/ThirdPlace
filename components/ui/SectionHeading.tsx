import { DrawLine, Reveal, RevealText } from "./Reveal";

/**
 * Section header: a numbered mono eyebrow with a drawing hairline, then the
 * display headline revealed by mask wipe.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  id,
  align = "left",
  className,
}: {
  /** Two-digit section number, e.g. "02". */
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  /** id for the <h2>, so the section can aria-labelledby it. */
  id: string;
  align?: "left" | "center";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className ?? ""}`}
    >
      <Reveal>
        <div
          className={`flex items-center gap-4 ${centered ? "justify-center" : ""}`}
        >
          <span className="text-eyebrow text-neon">{index}</span>
          <span className="text-eyebrow text-cream-faint">{eyebrow}</span>
          {!centered && <DrawLine className="flex-1" delay={0.15} />}
        </div>
      </Reveal>

      <RevealText delay={0.1} className="mt-6">
        <h2 id={id} className="text-3xl">
          {title}
        </h2>
      </RevealText>

      {intro && (
        <Reveal delay={0.25}>
          <div
            className={`mt-6 text-lg leading-relaxed text-cream-dim ${centered ? "mx-auto" : ""}`}
          >
            {intro}
          </div>
        </Reveal>
      )}
    </div>
  );
}
