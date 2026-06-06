"use client";

import { useEffect, useRef, useState } from "react";
import { MENU, type MenuCategory, type MenuItem, formatPrice } from "@/lib/menu";

const PIZZAS = MENU[0];
const DRINKS = MENU[1];

type Tab = "pizzas" | "drinks";

export default function MenuView() {
  const [tab, setTab] = useState<Tab>("pizzas");
  const [drinkCat, setDrinkCat] = useState<string>(DRINKS.categories[0].id);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      {/* Top-level tabs */}
      <div
        role="tablist"
        aria-label="Menu sections"
        className="sticky top-[68px] z-30 -mx-4 mb-2 flex justify-center gap-2 bg-bg/85 px-4 py-3 backdrop-blur-md sm:top-[72px]"
      >
        {(["pizzas", "drinks"] as Tab[]).map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t)}
              className={`rounded-full px-7 py-2.5 text-sm font-semibold uppercase tracking-[0.14em] transition-all ${
                active
                  ? "bg-accent text-white shadow-[0_10px_24px_-12px_rgba(20,61,34,0.8)]"
                  : "bg-surface text-text-muted ring-1 ring-line hover:text-accent"
              }`}
            >
              {t === "pizzas" ? "Pizzas" : "Drinks"}
            </button>
          );
        })}
      </div>

      {tab === "pizzas" ? (
        <div className="pb-16 pt-6">
          {PIZZAS.categories.map((cat) => (
            <CategoryBlock key={cat.id} category={cat} />
          ))}
        </div>
      ) : (
        <DrinksPanel active={drinkCat} onSelect={setDrinkCat} />
      )}
    </div>
  );
}

/* --------------------------- Drinks with sub-filter -------------------------- */

function DrinksPanel({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (id: string) => void;
}) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const cats = DRINKS.categories;
  const activeCat = cats.find((c) => c.id === active) ?? cats[0];

  const updateArrows = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  };

  useEffect(() => {
    updateArrows();
    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, []);

  // Keep the active chip scrolled into view.
  useEffect(() => {
    const chip = chipRefs.current[active];
    chip?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  const nudge = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(180, el.clientWidth * 0.6), behavior: "smooth" });
  };

  return (
    <div className="pb-16 pt-3">
      {/* sub-filter bar */}
      <div className="sticky top-[124px] z-20 -mx-4 bg-bg/85 px-2 py-2 backdrop-blur-md sm:top-[128px]">
        <div className="relative flex items-center">
          <ArrowButton
            dir="left"
            hidden={atStart}
            onClick={() => nudge(-1)}
          />
          <div
            ref={scrollerRef}
            className="no-scrollbar flex gap-2 overflow-x-auto scroll-px-4 px-8 sm:px-10"
            role="tablist"
            aria-label="Drink categories"
          >
            {cats.map((c) => {
              const isActive = c.id === active;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    chipRefs.current[c.id] = el;
                  }}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelect(c.id)}
                  className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-accent text-white shadow-sm"
                      : "bg-surface text-text-muted ring-1 ring-line hover:text-accent hover:ring-accent/40"
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
          <ArrowButton
            dir="right"
            hidden={atEnd}
            onClick={() => nudge(1)}
          />
        </div>
      </div>

      <div className="pt-7">
        <CategoryBlock category={activeCat} />
      </div>
    </div>
  );
}

function ArrowButton({
  dir,
  hidden,
  onClick,
}: {
  dir: "left" | "right";
  hidden: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={dir === "left" ? "Scroll categories left" : "Scroll categories right"}
      onClick={onClick}
      tabIndex={hidden ? -1 : 0}
      className={`absolute ${dir === "left" ? "left-0" : "right-0"} z-10 flex h-9 w-9 items-center justify-center rounded-full bg-surface text-accent shadow-md ring-1 ring-line transition-opacity duration-200 hover:bg-accent hover:text-white ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {dir === "left" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 6l6 6-6 6" />}
      </svg>
    </button>
  );
}

/* ------------------------------- Item rendering ------------------------------ */

function CategoryBlock({ category }: { category: MenuCategory }) {
  return (
    <section aria-label={category.label} className="mb-10">
      <div className="mb-5 flex items-center gap-3">
        <span className="checker-band h-5 w-5 rounded-[3px] [--check-size:5px]" aria-hidden="true" />
        <h2 className="font-display text-2xl text-text sm:text-3xl">{category.label}</h2>
      </div>
      {category.note && (
        <p className="-mt-2 mb-5 text-sm italic text-text-muted">{category.note}</p>
      )}
      <ul className="divide-y divide-line/70 overflow-hidden rounded-[var(--radius-card)] bg-surface ring-1 ring-line">
        {category.items.map((item) => (
          <ItemRow key={item.name} item={item} />
        ))}
      </ul>
    </section>
  );
}

function ItemRow({ item }: { item: MenuItem }) {
  return (
    <li className="flex items-baseline gap-3 px-5 py-4 sm:px-6">
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <h3 className="font-display text-lg text-text">{item.name}</h3>
          {item.signature && (
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.1em] text-accent">
              Favourite
            </span>
          )}
        </div>
        {item.description && (
          <p className="mt-1 text-sm leading-relaxed text-text-muted">
            {item.description}
          </p>
        )}
      </div>

      {/* dotted leader */}
      <span
        aria-hidden="true"
        className="hidden flex-1 translate-y-[-3px] border-b border-dotted border-line/80 sm:block"
      />

      <div className="flex-none text-right">
        {item.price != null && (
          <span className="font-display text-lg text-accent">
            {formatPrice(item.price)}
          </span>
        )}
        {item.options && (
          <span className="flex flex-wrap justify-end gap-x-3 gap-y-0.5 text-sm font-medium text-accent">
            {item.options.map((o) => (
              <span key={o.label}>
                <span className="text-text-muted">{o.label}</span>{" "}
                {formatPrice(o.price)}
              </span>
            ))}
          </span>
        )}
      </div>
    </li>
  );
}
