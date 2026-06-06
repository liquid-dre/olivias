type Props = {
  /** Height of the ribbon. */
  height?: number;
  /** Checker square size. */
  cell?: number;
  /** Green-on-white (default) or white-on-green. */
  invert?: boolean;
  className?: string;
};

/**
 * The signature green/white checkerboard ribbon - used as a section divider
 * and footer band. Decorative.
 */
export default function CheckerBand({
  height = 26,
  cell = 26,
  invert = false,
  className = "",
}: Props) {
  return (
    <div
      aria-hidden="true"
      className={`w-full ${className}`}
      style={{
        height,
        // CSS vars consumed by the .checker-band utility
        ["--check-size" as string]: `${cell}px`,
        ["--check-color" as string]: invert ? "#ffffff" : "var(--accent)",
        ["--check-bg" as string]: invert ? "var(--accent)" : "#ffffff",
      }}
    >
      <div className="checker-band h-full w-full" />
    </div>
  );
}
