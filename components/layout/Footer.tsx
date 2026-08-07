import { LogoMark } from "@/components/brand/LogoMark";
import { SITE } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-line bg-ink">
      <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            {/* One slow glow cycle on the handle ties back to the hero sign. */}
            <LogoMark className="h-14 w-auto animate-glow-pulse text-cream" />
            <p className="mt-5 font-sans text-sm tracking-[0.22em] text-cream uppercase">
              {SITE.name}
            </p>
            <p lang="ar" dir="rtl" className="mt-1.5 text-sm text-cream-faint">
              {SITE.nameAr}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-faint">
              {SITE.tagline} on the {SITE.address.city} Corniche.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h2 className="text-eyebrow text-cream-faint">Find us</h2>
              <address className="mt-4 text-sm leading-relaxed text-cream-dim not-italic">
                {SITE.address.villa}
                <br />
                {SITE.address.street}
                <br />
                {SITE.address.city}, {SITE.address.country}
              </address>
              <a
                href={SITE.maps.google}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-mono text-xs tracking-[0.1em] text-amber transition-colors hover:text-neon-bright"
              >
                {SITE.address.plusCode} ↗
              </a>
            </div>

            <div>
              <h2 className="text-eyebrow text-cream-faint">Reach us</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={SITE.phone.href}
                    className="font-mono tracking-[0.06em] text-cream-dim transition-colors hover:text-neon-bright"
                  >
                    {SITE.phone.display}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream-dim transition-colors hover:text-neon-bright"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream-dim transition-colors hover:text-neon-bright"
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ink-line pt-7 text-xs text-cream-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p className="font-mono tracking-[0.1em]">
            Home first · Work second · This third
          </p>
        </div>
      </div>
    </footer>
  );
}
