import type { Metadata } from "next";
import CheckerBand from "@/components/CheckerBand";
import SlideButton from "@/components/SlideButton";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-bg px-4 pt-24 text-center">
      <p className="font-script text-4xl text-accent">Ah, scusa!</p>
      <h1 className="font-display mt-2 text-5xl tracking-tight text-text sm:text-6xl">
        404
      </h1>
      <p className="mt-4 max-w-sm text-text-muted">
        This slice has gone missing. Let&rsquo;s get you back to something
        delicious.
      </p>

      <CheckerBand height={14} cell={18} className="my-8 max-w-xs" />

      <div className="flex flex-col gap-3 sm:flex-row">
        <SlideButton href="/" variant="primary">
          Back home
        </SlideButton>
        <SlideButton href="/menu" variant="outline">
          View the menu
        </SlideButton>
      </div>
    </div>
  );
}
