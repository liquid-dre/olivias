import Reveal from "@/components/Reveal";
import OrderButton from "@/components/OrderButton";
import SlideButton from "@/components/SlideButton";
import CheckerBand from "@/components/CheckerBand";

export default function OrderCTA() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-4 sm:px-6 lg:pb-28">
        <Reveal className="relative overflow-hidden rounded-3xl bg-accent text-bg">
          <div
            aria-hidden="true"
            className="checkerboard pointer-events-none absolute -bottom-8 -right-8 h-56 w-56 opacity-10 [--check-color:#fff] [--check-size:30px]"
          />
          <CheckerBand height={10} cell={24} invert />
          <div className="px-6 py-14 text-center sm:px-10 sm:py-20">
            <p className="font-script text-3xl text-bg/90">Hungry yet?</p>
            <h2 className="font-display mx-auto mt-3 max-w-2xl text-4xl leading-[1.05] tracking-tight sm:text-6xl">
              Let&rsquo;s get a pizza in the fire.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-lg text-bg/80">
              Two locations, one message away. Pick your kitchen and order
              straight from WhatsApp.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <OrderButton label="Order on WhatsApp" variant="onAccentSolid" />
              <SlideButton href="/menu" variant="onAccent">
                Browse the menu
              </SlideButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
