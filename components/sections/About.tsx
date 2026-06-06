import Image from "next/image";
import Reveal from "@/components/Reveal";

const CRAFT = [
  {
    k: "Slow-proved",
    v: "Our signature dough is left to prove slow, so it bakes light, airy and easy to digest.",
  },
  {
    k: "Wood-fired fast",
    v: "Into a roaring oven and out in a flash, that blistered, leoparded cornicione.",
  },
  {
    k: "Honest toppings",
    v: "San Marzano tomato, fior di latte, basil, good olive oil. Nothing to hide behind.",
  },
];

export default function About() {
  return (
    <section id="story" className="bg-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-28">
        {/* Image cluster (left - inverts the hero) */}
        <Reveal className="relative order-last lg:order-first">
          <div className="relative aspect-[5/6] w-full max-w-md overflow-hidden rounded-[28px] shadow-[0_30px_70px_-30px_rgba(20,61,34,0.4)] ring-1 ring-black/5 sm:-rotate-2">
            <Image
              src="/images/craft.jpg"
              alt="Rustic, flour-dusted artisan loaves beside a sheaf of wheat"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 90vw, 440px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -right-3 hidden w-40 overflow-hidden rounded-2xl shadow-xl ring-4 ring-surface sm:block">
            <div className="relative aspect-square">
              <Image
                src="/images/about-dough.jpg"
                alt="A freshly fired pizza, close up"
                fill
                loading="lazy"
                sizes="160px"
                className="object-cover"
              />
            </div>
          </div>
          {/* checker tab */}
          <div
            aria-hidden="true"
            className="checkerboard absolute -left-4 top-8 hidden h-20 w-20 rounded-md opacity-90 shadow-md sm:block [--check-size:20px]"
          />
        </Reveal>

        {/* Copy (right) */}
        <Reveal delay={100}>
          <p className="font-script text-3xl text-accent">Our story</p>
          <h2 className="font-display mt-2 text-4xl leading-tight tracking-tight text-text sm:text-5xl">
            It always starts with the dough.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">
            Olivia&rsquo;s grew out of the same kitchen love that built{" "}
            <span className="text-text">Oscar&rsquo;s</span>, a family that
            believes a great pizza is mostly patience. We mix, we wait, we
            stretch by hand, and we let the wood-fire do the talking. The result
            is the signature slice Harare can&rsquo;t stop talking about.
          </p>

          <div className="mt-9 space-y-5">
            {CRAFT.map((c, i) => (
              <div key={c.k} className="flex gap-4">
                <span className="font-display mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-full bg-accent-soft text-sm text-accent">
                  {`0${i + 1}`}
                </span>
                <p className="text-text-muted">
                  <span className="font-semibold text-text">{c.k}.</span> {c.v}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
