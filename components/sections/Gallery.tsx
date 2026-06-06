import Image from "next/image";
import Reveal from "@/components/Reveal";

// Varied tiles for a curated, non-uniform grid.
const SHOTS = [
  { src: "/images/gallery-3.jpg", alt: "A bubbling, golden pizza fresh from the fire", span: "sm:col-span-2 sm:row-span-2" },
  { src: "/images/gallery-6.jpg", alt: "Close-up of a leoparded Neapolitan crust", span: "" },
  { src: "/images/interior.jpg", alt: "Warm, busy pizzeria interior", span: "" },
  { src: "/images/gallery-4.jpg", alt: "A classic margherita, basil and all", span: "" },
  { src: "/images/gallery-2.jpg", alt: "A slice being lifted, cheese pulling", span: "" },
  { src: "/images/gallery-1.jpg", alt: "Top-down pizza on a rustic table", span: "sm:col-span-2" },
];

export default function Gallery() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-script text-3xl text-accent">Straight off the peel</p>
          <h2 className="font-display mt-2 text-4xl leading-tight tracking-tight text-text sm:text-5xl">
            Come hungry, leave happy.
          </h2>
        </Reveal>

        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[210px] sm:grid-cols-4 sm:gap-4">
          {SHOTS.map((shot, i) => (
            <Reveal
              key={shot.src}
              delay={i * 60}
              className={`relative overflow-hidden rounded-2xl ring-1 ring-line ${shot.span}`}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                loading="lazy"
                sizes="(max-width:640px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 hover:scale-[1.05]"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
