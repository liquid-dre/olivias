"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LOCATIONS, whatsappLink, ORDER_MESSAGE } from "@/lib/site";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import SlideButton, { type SlideVariant } from "@/components/SlideButton";

type Props = {
  label?: string;
  variant?: SlideVariant;
  size?: "sm" | "md";
  /** Pre-filled WhatsApp message; defaults to the order template. */
  message?: string;
  /** Heading shown in the location picker. */
  prompt?: string;
  className?: string;
  fullWidth?: boolean;
};

/**
 * "Order on WhatsApp" CTA. Because Olivia's has two numbers, this opens a
 * small location picker first, then deep-links to the chosen venue's chat.
 */
export default function OrderButton({
  label = "Order on WhatsApp",
  variant = "primary",
  size = "md",
  message = ORDER_MESSAGE,
  prompt = "Which kitchen are we cooking for?",
  className = "",
  fullWidth = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const hasOpened = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    // move focus into the dialog
    const t = window.setTimeout(() => {
      dialogRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    }, 20);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open]);

  // Return focus to the trigger ONLY after a real close — never on mount
  // (focusing on mount would scroll the page to a low-down button).
  useEffect(() => {
    if (open) {
      hasOpened.current = true;
    } else if (hasOpened.current) {
      triggerRef.current?.querySelector<HTMLElement>("button")?.focus();
    }
  }, [open]);

  return (
    <>
      <span ref={triggerRef} className={fullWidth ? "block w-full" : "contents"}>
        <SlideButton
          variant={variant}
          size={size}
          fullWidth={fullWidth}
          className={className}
          onClick={() => setOpen(true)}
          icon={<WhatsAppIcon className="h-[1.15em] w-[1.15em]" />}
        >
          {label}
        </SlideButton>
      </span>

      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute inset-0 bg-accent-deep/45 backdrop-blur-[3px] animate-[ol-fade_0.25s_ease]"
            onClick={() => setOpen(false)}
          />
          <div
            ref={dialogRef}
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-surface shadow-2xl ring-1 ring-line animate-[pop_0.28s_cubic-bezier(0.22,1,0.36,1)]"
          >
            <div className="checker-band h-2.5 w-full" aria-hidden="true" />
            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-text-muted">
                    Olivia&rsquo;s
                  </p>
                  <h2
                    id={titleId}
                    className="font-display mt-1 text-2xl text-text"
                  >
                    {prompt}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="-mr-1 -mt-1 rounded-full p-2 text-text-muted hover:bg-accent-soft hover:text-accent"
                  aria-label="Close"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </button>
              </div>

              <ul className="mt-5 space-y-3">
                {LOCATIONS.map((loc) => (
                  <li key={loc.id}>
                    <a
                      href={whatsappLink(loc.whatsapp, message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface-2 px-4 py-4 transition-colors hover:border-accent hover:bg-accent-soft"
                    >
                      <span className="min-w-0">
                        <span className="block font-display text-lg text-text">
                          {loc.name}
                        </span>
                        <span className="block truncate text-sm text-text-muted">
                          {loc.area} · {loc.phoneDisplay}
                        </span>
                      </span>
                      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-accent text-white transition-transform group-hover:scale-105">
                        <WhatsAppIcon className="h-5 w-5" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-center text-xs text-text-muted">
                Opens WhatsApp · we reply quickest 11am–9pm
              </p>
            </div>
          </div>
        </div>
      )}

      <style>{`@keyframes pop{from{opacity:0;transform:translateY(12px) scale(0.97)}to{opacity:1;transform:none}}`}</style>
    </>
  );
}
