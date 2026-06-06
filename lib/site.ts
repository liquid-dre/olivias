// Central brand + location config for Olivia's.

export type Location = {
  id: string;
  name: string;
  area: string;
  address: string;
  /** WhatsApp number in international format, digits only (for wa.me). */
  whatsapp: string;
  /** Human-readable phone. */
  phoneDisplay: string;
  /** Embeddable Google Maps query. */
  mapQuery: string;
  /** Pizza & Pints night for this venue. */
  pintsNight: string;
};

export const SITE = {
  name: "Olivia's",
  tagline: "Neapolitan Pizzeria",
  city: "Harare",
  instagram: "olivias_pizzeria",
  instagramUrl: "https://instagram.com/olivias_pizzeria",
  description:
    "Olivia's is a Neapolitan pizzeria in Harare known for its signature hand-stretched dough, sister to Oscar's. Two homes: Hunters Moon, Highlands and Quorn Avenue, Mt Pleasant.",
};

export const LOCATIONS: Location[] = [
  {
    id: "hunters-moon",
    name: "Hunters Moon",
    area: "Highlands",
    address: "Hunters Moon Estate, 3 Ridgeway North, Highlands",
    whatsapp: "263787996363",
    phoneDisplay: "+263 78 799 6363",
    mapQuery: "Hunters Moon Estate, 3 Ridgeway North, Highlands, Harare",
    pintsNight: "Fridays 4–8pm",
  },
  {
    id: "quorn-avenue",
    name: "Quorn Avenue",
    area: "Mt Pleasant",
    address: "Quorn Avenue, Mt Pleasant",
    whatsapp: "263785977268",
    phoneDisplay: "+263 78 597 7268",
    mapQuery: "Quorn Avenue, Mt Pleasant, Harare",
    pintsNight: "Saturdays 4–8pm",
  },
];

/** Build a wa.me link with an optional pre-filled order message. */
export function whatsappLink(number: string, message?: string): string {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const ORDER_MESSAGE =
  "Ciao Olivia's! I'd like to place an order for collection / delivery:";
