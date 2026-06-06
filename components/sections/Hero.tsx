import Image from "next/image";
import OrderButton from "@/components/OrderButton";
import SlideButton from "@/components/SlideButton";
import ArrowRight from "@/components/icons/ArrowRight";
import SealBadge from "@/components/SealBadge";
import { LOCATIONS } from "@/lib/site";

export default function Hero() {
  return (
    <section className="grain relative overflow-hidden bg-bg pt-28 sm:pt-32">
      {/* faint checkerboard wash, top-right */}
      <div
        aria-hidden="true"
        className="checkerboard pointer-events-none absolute -right-10 -top-6 h-56 w-56 opacity-[0.05] [--check-size:30px]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-6">
        {/* Copy */}
        <div className="relative z-10 max-w-xl">
          <p className="inline-flex items-center gap-2.5 rounded-full bg-accent-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="checker-band inline-block h-3 w-6 rounded-[2px] [--check-size:6px]" />
            Hand-stretched · Wood-fired · Harare
          </p>

          <h1 className="font-display mt-6 text-[2.7rem] leading-[1.02] tracking-tight text-text sm:text-6xl lg:text-[4.1rem]">
            Naples, by way of{" "}
            <span className="relative whitespace-nowrap text-accent">
              Harare
              <Underline />
            </span>
            .
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-text-muted">
            Olivia&rsquo;s stretches its signature dough by hand and fires it
            fast: blistered, leoparded crust, San Marzano tomato and milky
            fior di latte. The slice Harare keeps coming back for. Sister to{" "}
            <span className="text-text">Oscar&rsquo;s</span>.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <OrderButton label="Order on WhatsApp" variant="primary" />
            <SlideButton
              href="/menu"
              variant="outline"
              icon={<ArrowRight className="h-[1.05em] w-[1.05em]" />}
            >
              View menu
            </SlideButton>
          </div>

          {/* location chips */}
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {LOCATIONS.map((loc) => (
              <span key={loc.id} className="inline-flex items-center gap-2 text-text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="font-medium text-text">{loc.name}</span>
                <span className="text-text-muted">{loc.area}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Image cluster */}
        <div className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[28px] bg-surface shadow-[0_40px_80px_-32px_rgba(20,61,34,0.45)] ring-1 ring-black/5 sm:rotate-[1.5deg]">
            <Image
              src="/images/hero.jpg"
              alt="A wood-fired Neapolitan margherita with leoparded crust, fresh basil and a pizza cutter beside it"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 460px"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
          </div>

          {/* seal badge */}
          <SealBadge
            size={138}
            className="absolute -left-3 bottom-6 hidden drop-shadow-xl sm:block lg:-left-8"
          />

          {/* floating dough note */}
          <div className="absolute -right-2 top-4 hidden rotate-[4deg] rounded-2xl bg-surface px-4 py-3 shadow-xl ring-1 ring-line sm:block">
            <p className="font-script text-2xl leading-none text-accent">Since day one</p>
            <p className="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-text-muted">
              Our signature dough
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Underline() {
  return (
    <svg
      className="absolute -bottom-2 left-0 h-3 w-full text-gold"
      viewBox="0 0 200 12"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M2 8C40 3 90 3 198 6"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
