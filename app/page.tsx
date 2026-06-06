import Hero from "@/components/sections/Hero";
import PizzaAndPints from "@/components/sections/PizzaAndPints";
import About from "@/components/sections/About";
import MenuHighlights from "@/components/sections/MenuHighlights";
import Gallery from "@/components/sections/Gallery";
import Locations from "@/components/sections/Locations";
import OrderCTA from "@/components/sections/OrderCTA";
import CheckerBand from "@/components/CheckerBand";

export default function Home() {
  return (
    <>
      <Hero />
      <CheckerBand height={22} cell={22} />
      <PizzaAndPints />
      <About />
      <MenuHighlights />
      <Gallery />
      <Locations />
      <OrderCTA />
    </>
  );
}
