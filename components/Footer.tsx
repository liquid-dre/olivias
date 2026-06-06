import Link from "next/link";
import Wordmark from "@/components/Wordmark";
import { SITE, LOCATIONS } from "@/lib/site";
import InstagramIcon from "@/components/icons/InstagramIcon";
import OrderButton from "@/components/OrderButton";

export default function Footer() {
  const year = 2026;
  return (
    <footer className="relative mt-px bg-accent text-bg">
      {/* signature checkerboard band */}
      <div
        className="h-7 w-full"
        aria-hidden="true"
        style={{
          ["--check-size" as string]: "28px",
          ["--check-color" as string]: "#ffffff",
          ["--check-bg" as string]: "var(--accent-deep)",
        }}
      >
        <div className="checker-band h-full w-full" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Wordmark size="md" tone="cream" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-bg/75">
              Neapolitan pizza, hand-stretched dough and a proper pint, made
              with love in {SITE.city}. Sister to Oscar&rsquo;s.
            </p>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-bg/10 px-4 py-2 text-sm font-medium text-bg ring-1 ring-bg/20 transition-colors hover:bg-bg/20"
            >
              <InstagramIcon className="h-4 w-4" />@{SITE.instagram}
            </a>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-bg/60">
              Find us
            </h3>
            <ul className="mt-4 space-y-4">
              {LOCATIONS.map((loc) => (
                <li key={loc.id} className="text-sm">
                  <p className="font-display text-base text-bg">{loc.name}</p>
                  <p className="text-bg/70">{loc.address}</p>
                  <a
                    href={`tel:+${loc.whatsapp}`}
                    className="text-bg/85 underline-offset-2 hover:underline"
                  >
                    {loc.phoneDisplay}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-bg/60">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/menu" className="text-bg/85 hover:text-bg">
                  Full menu
                </Link>
              </li>
              <li>
                <Link href="/#pizza-pints" className="text-bg/85 hover:text-bg">
                  Pizza &amp; Pints
                </Link>
              </li>
              <li>
                <Link href="/#story" className="text-bg/85 hover:text-bg">
                  Our story
                </Link>
              </li>
              <li>
                <Link href="/#locations" className="text-bg/85 hover:text-bg">
                  Visit us
                </Link>
              </li>
            </ul>
            <div className="mt-6">
              <OrderButton label="Order now" variant="onAccentSolid" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-bg/15 pt-6 text-xs text-bg/60 sm:flex-row">
          <p>
            © {year} {SITE.name} {SITE.tagline}. All rights reserved.
          </p>
          <p>
            Pizza with love, the Oscar&rsquo;s family · {SITE.city}, Zimbabwe
          </p>
        </div>
      </div>
    </footer>
  );
}
