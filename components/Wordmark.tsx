import { SITE } from "@/lib/site";

type Props = {
  /** Visual scale. */
  size?: "sm" | "md" | "lg" | "xl";
  /** Color treatment: green on light, or cream on green. */
  tone?: "green" | "cream";
  /** Show the "Neapolitan Pizzeria" badge line with checker ticks. */
  withBadge?: boolean;
  className?: string;
};

const SCRIPT_SIZE: Record<NonNullable<Props["size"]>, string> = {
  sm: "text-[1.7rem] leading-none",
  md: "text-[2.2rem] leading-none",
  lg: "text-5xl leading-none",
  xl: "text-6xl sm:text-7xl leading-none",
};

const BADGE_SIZE: Record<NonNullable<Props["size"]>, string> = {
  sm: "text-[0.5rem] tracking-[0.32em]",
  md: "text-[0.58rem] tracking-[0.34em]",
  lg: "text-[0.7rem] tracking-[0.4em]",
  xl: "text-[0.78rem] tracking-[0.42em]",
};

/**
 * Olivia's wordmark - green script over a small "Neapolitan Pizzeria" badge,
 * flanked by checkerboard ticks. Decorative-but-labelled brand lockup.
 */
export default function Wordmark({
  size = "md",
  tone = "green",
  withBadge = true,
  className = "",
}: Props) {
  const scriptColor = tone === "green" ? "text-accent" : "text-bg";
  const badgeColor = tone === "green" ? "text-accent/80" : "text-bg/80";
  const tickColor =
    tone === "green" ? "var(--accent)" : "rgba(247,243,233,0.9)";

  return (
    <span
      className={`inline-flex flex-col items-center ${className}`}
      aria-label={`${SITE.name}, ${SITE.tagline}`}
      role="img"
    >
      <span
        className={`font-script ${SCRIPT_SIZE[size]} ${scriptColor} pr-[0.05em]`}
        aria-hidden="true"
      >
        Olivia&rsquo;s
      </span>
      {withBadge && (
        <span
          className={`mt-1 flex items-center gap-2 ${BADGE_SIZE[size]} ${badgeColor} font-sans font-semibold uppercase`}
          aria-hidden="true"
        >
          <Ticks color={tickColor} />
          <span className="whitespace-nowrap">Neapolitan Pizzeria</span>
          <Ticks color={tickColor} />
        </span>
      )}
    </span>
  );
}

function Ticks({ color }: { color: string }) {
  return (
    <svg width="22" height="6" viewBox="0 0 22 6" fill="none" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect
          key={i}
          x={i * 3}
          y={(i % 2) * 3}
          width="3"
          height="3"
          fill={color}
        />
      ))}
    </svg>
  );
}
