import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SlideButton from "@/components/SlideButton";
import ArrowRight from "@/components/icons/ArrowRight";
import { FEATURED_PIZZAS, formatPrice } from "@/lib/menu";

// Photo per featured pizza (by name) - falls back gracefully.
const PHOTO: Record<string, string> = {
  Margherita: "/images/gallery-1.jpg",
  Bufala: "/images/gallery-5.jpg",
  Diavola: "/images/oven.jpg",
  "Salsiccia e Friarielli": "/images/gallery-2.jpg",
};

export default function MenuHighlights() {
  return (
    <section className="bg-bg">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal className="flex flex-col items-end justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-script text-3xl text-accent">From the oven</p>
            <h2 className="font-display mt-2 max-w-md text-4xl leading-tight tracking-tight text-text sm:text-5xl">
              A few of the favourites.
            </h2>
          </div>
          <SlideButton
            href="/menu"
            variant="outline"
            size="sm"
            className="self-start sm:self-auto"
            icon={<ArrowRight className="h-4 w-4" />}
          >
            View full menu
          </SlideButton>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PIZZAS.map((pizza, i) => (
            <Reveal as="article" key={pizza.name} delay={i * 80}>
              <Link
                href="/menu"
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-surface ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(20,61,34,0.45)] hover:ring-accent/30"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={PHOTO[pizza.name] ?? "/images/gallery-1.jpg"}
                    alt={`${pizza.name} pizza`}
                    fill
                    loading="lazy"
                    sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 300px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  {pizza.signature && (
                    <span className="absolute left-3 top-3 rounded-full bg-bg/95 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-accent shadow-sm">
                      Signature
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl text-text">{pizza.name}</h3>
                    <span className="font-display text-lg text-accent">
                      {pizza.price != null ? formatPrice(pizza.price) : ""}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {pizza.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
