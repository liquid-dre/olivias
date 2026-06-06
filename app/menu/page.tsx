import type { Metadata } from "next";
import MenuView from "@/components/menu/MenuView";
import OrderButton from "@/components/OrderButton";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full Olivia's menu: Neapolitan pizzas made with our signature dough, plus draught, wine, cocktails and coffee. Prices in USD.",
};

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-bg pt-24 sm:pt-28">
      {/* Page header */}
      <header className="mx-auto max-w-4xl px-4 pb-2 text-center sm:px-6">
        <p className="font-script text-3xl text-accent">Buon appetito</p>
        <h1 className="font-display mt-1 text-5xl tracking-tight text-text sm:text-6xl">
          The Menu
        </h1>
        <p className="mx-auto mt-4 max-w-md text-text-muted">
          Hand-stretched Neapolitan pizza and a proper drinks list. All prices
          in USD. Fired fresh at both {SITE.name} kitchens.
        </p>
        <div className="mt-6 flex justify-center">
          <OrderButton label="Order on WhatsApp" variant="primary" />
        </div>
      </header>

      <div className="mt-8">
        <MenuView />
      </div>
    </div>
  );
}
