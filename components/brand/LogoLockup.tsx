import { LogoMark } from "./LogoMark";
import { SITE } from "@/lib/site";

/**
 * Mark + wordmark. The Latin wordmark is live text in the display serif; the
 * Arabic is live text in IBM Plex Sans Arabic, carrying lang/dir so screen
 * readers switch voice and bidi resolves correctly.
 */

type Size = "sm" | "md" | "lg";

const MARK_SIZE: Record<Size, string> = {
  sm: "h-7",
  md: "h-10",
  lg: "h-16",
};

const TEXT_SIZE: Record<Size, string> = {
  sm: "text-[0.7rem] tracking-[0.2em]",
  md: "text-sm tracking-[0.22em]",
  lg: "text-lg tracking-[0.24em]",
};

export function LogoLockup({
  size = "md",
  showArabic = false,
  className,
}: {
  size?: Size;
  showArabic?: boolean;
  className?: string;
}) {
  return (
    <span className={`flex items-center gap-3 ${className ?? ""}`}>
      <LogoMark className={`${MARK_SIZE[size]} w-auto text-cream`} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans uppercase text-cream ${TEXT_SIZE[size]}`}
        >
          {SITE.name}
        </span>
        {showArabic && (
          <span
            lang="ar"
            dir="rtl"
            className="mt-1 text-xs text-cream-faint"
          >
            {SITE.nameAr}
          </span>
        )}
      </span>
    </span>
  );
}
