import Reveal from "@/components/Reveal";
import OrderButton from "@/components/OrderButton";
import SlideButton from "@/components/SlideButton";
import { LOCATIONS, SITE } from "@/lib/site";

export default function Locations() {
  return (
    <section id="locations" className="bg-bg">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal className="max-w-2xl">
          <p className="font-script text-3xl text-accent">Two homes</p>
          <h2 className="font-display mt-2 text-4xl leading-tight tracking-tight text-text sm:text-5xl">
            Find your nearest table.
          </h2>
          <p className="mt-4 text-lg text-text-muted">
            Two kitchens across Harare, the same signature dough. Drop a pin,
            give us a shout on WhatsApp, and we&rsquo;ll fire one up.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {LOCATIONS.map((loc, i) => (
            <Reveal
              as="article"
              key={loc.id}
              delay={i * 100}
              className="overflow-hidden rounded-[var(--radius-card)] bg-surface ring-1 ring-line"
            >
              <div className="relative aspect-[16/10] w-full bg-accent-soft">
                {/* Fallback shown beneath the map while it loads (or if blocked). */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-accent/70">
                  <div
                    aria-hidden="true"
                    className="checkerboard absolute inset-0 opacity-[0.06] [--check-size:22px]"
                  />
                  <PinIcon />
                  <span className="text-sm font-medium">{loc.area}, {SITE.city}</span>
                </div>
                <iframe
                  title={`Map to Olivia's ${loc.name}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(loc.mapQuery)}&z=15&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0 grayscale-[0.15]"
                />
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="checker-band h-5 w-5 rounded-[3px] [--check-size:5px]" aria-hidden="true" />
                  <h3 className="font-display text-2xl text-text">{loc.name}</h3>
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                    {loc.area}
                  </span>
                </div>

                <p className="mt-4 flex items-start gap-3 text-text-muted">
                  <PinIcon />
                  {loc.address}
                </p>
                <p className="mt-2 flex items-center gap-3 text-text-muted">
                  <PhoneIcon />
                  <a href={`tel:+${loc.whatsapp}`} className="hover:text-accent">
                    {loc.phoneDisplay}
                  </a>
                </p>
                <p className="mt-2 flex items-center gap-3 text-text-muted">
                  <ClockIcon />
                  Pizza &amp; Pints · {loc.pintsNight}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <OrderButton
                    label="Order here"
                    variant="primary"
                    size="sm"
                    prompt={`Ordering from ${loc.name}, confirm?`}
                  />
                  <SlideButton
                    href={`https://maps.google.com/maps?q=${encodeURIComponent(loc.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="sm"
                    icon={<PinIcon />}
                  >
                    Directions
                  </SlideButton>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PinIcon() {
  return (
    <svg className="mt-0.5 h-[1.1rem] w-[1.1rem] flex-none text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg className="h-[1.1rem] w-[1.1rem] flex-none text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.5-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg className="h-[1.1rem] w-[1.1rem] flex-none text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
