import Image from "next/image";
import OrderButton from "@/components/OrderButton";
import { LOCATIONS } from "@/lib/site";
import Reveal from "@/components/Reveal";

export default function PizzaAndPints() {
  return (
    <section id="pizza-pints" className="relative overflow-hidden bg-accent text-bg">
      {/* checker corner accents */}
      <div
        aria-hidden="true"
        className="checkerboard pointer-events-none absolute right-0 top-0 h-40 w-40 opacity-10 [--check-color:#fff] [--check-size:26px]"
      />
      <div
        aria-hidden="true"
        className="checkerboard pointer-events-none absolute bottom-0 left-0 h-32 w-32 opacity-10 [--check-color:#fff] [--check-size:26px]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full bg-bg/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-bg ring-1 ring-bg/20">
            The weekly ritual
          </p>

          <h2 className="font-display mt-5 text-5xl leading-none tracking-tight sm:text-6xl lg:text-7xl">
            Pizza &amp; Pints
          </h2>

          <div className="mt-5 flex items-end gap-4">
            <span className="font-display text-6xl leading-none text-gold">$15</span>
            <p className="max-w-xs pb-1 text-base leading-snug text-bg/85">
              A selected pizza <span className="text-bg">+</span> a draught pint
              or a glass of house wine. Simple, generous, golden hour.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.id}
                className="rounded-2xl bg-bg/10 p-4 ring-1 ring-bg/15 backdrop-blur-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bg/65">
                  {loc.name} · {loc.area}
                </p>
                <p className="font-display mt-1 text-xl text-bg">{loc.pintsNight}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <OrderButton label="Reserve your table" variant="onAccentSolid" prompt="Booking a Pizza & Pints table, where to?" message="Ciao Olivia's! I'd love to book a table for Pizza & Pints:" />
          </div>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-[28px] ring-1 ring-bg/20">
            <Image
              src="/images/pints.jpg"
              alt="A frothy, freshly poured pint catching the light"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 80vw, 380px"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-accent-deep/40 to-transparent" />
          </div>
          {/* price tag */}
          <div className="absolute -left-3 top-6 rotate-[-6deg] rounded-full bg-gold px-5 py-2 font-display text-lg text-accent-deep shadow-lg">
            Golden hour
          </div>
        </Reveal>
      </div>
    </section>
  );
}
