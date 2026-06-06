// Menu data for Olivia's - Neapolitan Pizzeria.
// Sample data per brief; structured so the real menu can drop straight in.

export type PriceOption = {
  /** Short label for this price, e.g. "Glass", "Bottle", "Pint". */
  label: string;
  /** Price in USD, numeric (no symbol). */
  price: number;
};

export type MenuItem = {
  name: string;
  description?: string;
  /** Single price in USD. Omit when the item uses `options` instead. */
  price?: number;
  /** Multiple priced variants (glass/bottle, sizes, etc.). */
  options?: PriceOption[];
  /** Mark a couple of crowd favourites. */
  signature?: boolean;
};

export type MenuCategory = {
  id: string;
  /** Display label for the sub-filter chip / heading. */
  label: string;
  /** Optional one-line note shown under the category heading. */
  note?: string;
  items: MenuItem[];
};

export type MenuSection = {
  id: "pizzas" | "drinks";
  label: string;
  categories: MenuCategory[];
};

export const PIZZAS: MenuCategory[] = [
  {
    id: "pizzas",
    label: "Pizzas",
    note: "Hand-stretched Neapolitan dough, fired fast and blistered.",
    items: [
      {
        name: "Margherita",
        description: "San Marzano tomato, fior di latte, fresh basil, EVOO",
        price: 10,
        signature: true,
      },
      {
        name: "Marinara",
        description: "San Marzano tomato, garlic, oregano, EVOO",
        price: 8,
      },
      {
        name: "Bufala",
        description: "San Marzano tomato, buffalo mozzarella, basil",
        price: 13,
        signature: true,
      },
      {
        name: "Diavola",
        description: "Tomato, mozzarella, spicy salami, chilli",
        price: 13,
      },
      {
        name: "Prosciutto e Funghi",
        description: "Tomato, mozzarella, ham, mushrooms",
        price: 13,
      },
      {
        name: "Quattro Formaggi",
        description: "Mozzarella, gorgonzola, parmesan, provolone",
        price: 13,
      },
      {
        name: "Capricciosa",
        description: "Tomato, mozzarella, ham, mushrooms, artichokes, olives",
        price: 14,
      },
      {
        name: "Salsiccia e Friarielli",
        description: "Mozzarella, Italian sausage, wild broccoli",
        price: 14,
        signature: true,
      },
      {
        name: "Napoli",
        description: "Tomato, mozzarella, anchovies, capers, olives",
        price: 12,
      },
      {
        name: "Vegetariana",
        description: "Tomato, mozzarella, grilled seasonal vegetables",
        price: 12,
      },
      {
        name: "Calzone",
        description: "Folded: ricotta, mozzarella, ham, tomato",
        price: 13,
      },
    ],
  },
];

export const DRINKS: MenuCategory[] = [
  {
    id: "draught",
    label: "Draught",
    note: "Poured cold, on tap.",
    items: [
      { name: "House Lager", description: "Pint", price: 4, signature: true },
      { name: "House Ale", description: "Pint", price: 4 },
    ],
  },
  {
    id: "beers",
    label: "Beers",
    items: [
      { name: "Local", price: 2.5 },
      { name: "Imported", price: 3 },
    ],
  },
  {
    id: "wine",
    label: "Wine",
    items: [
      {
        name: "House Red",
        options: [
          { label: "Glass", price: 3 },
          { label: "Bottle", price: 12 },
        ],
      },
      {
        name: "House White",
        options: [
          { label: "Glass", price: 3 },
          { label: "Bottle", price: 12 },
        ],
      },
      { name: "Prosecco", price: 25 },
    ],
  },
  {
    id: "cocktails",
    label: "Cocktails",
    items: [
      { name: "Aperol Spritz", price: 8, signature: true },
      { name: "Negroni", price: 7 },
      { name: "Espresso Martini", price: 8 },
    ],
  },
  {
    id: "soft-drinks",
    label: "Soft Drinks",
    items: [
      { name: "Soft Drink", price: 1.5 },
      { name: "Sparkling Water", price: 3 },
      { name: "Juice", price: 3 },
    ],
  },
  {
    id: "coffee",
    label: "Coffee",
    items: [
      { name: "Espresso", price: 2 },
      { name: "Cappuccino", price: 4 },
      { name: "Affogato", description: "Espresso over vanilla gelato", price: 5 },
    ],
  },
];

export const MENU: MenuSection[] = [
  { id: "pizzas", label: "Pizzas", categories: PIZZAS },
  { id: "drinks", label: "Drinks", categories: DRINKS },
];

/** Four pizzas shown on the homepage highlights, linking to /menu. */
export const FEATURED_PIZZAS: MenuItem[] = [
  PIZZAS[0].items[0], // Margherita
  PIZZAS[0].items[2], // Bufala
  PIZZAS[0].items[3], // Diavola
  PIZZAS[0].items[7], // Salsiccia e Friarielli
];

/** Format a USD price, dropping the decimal when whole. */
export function formatPrice(value: number): string {
  return value % 1 === 0 ? `$${value}` : `$${value.toFixed(2)}`;
}
