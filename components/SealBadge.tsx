type Props = {
  className?: string;
  /** Diameter in px. */
  size?: number;
  text?: string;
};

/**
 * Circular brand seal with text on a path and a small pizza glyph in the
 * centre. Spins slowly; halts under prefers-reduced-motion (handled inline).
 */
export default function SealBadge({
  className = "",
  size = 132,
  text = "OLIVIA'S · NEAPOLITAN PIZZERIA · SIGNATURE DOUGH · ",
}: Props) {
  return (
    <div
      className={`seal ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" className="seal__svg h-full w-full">
        <defs>
          <path
            id="seal-path"
            d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
          />
        </defs>
        <circle cx="100" cy="100" r="96" fill="var(--accent)" />
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeDasharray="2 5"
        />
        <text className="seal__text" fill="#fff">
          <textPath href="#seal-path" startOffset="0">
            {text}
          </textPath>
        </text>
        {/* centre pizza glyph */}
        <g stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round">
          <circle cx="100" cy="100" r="26" />
          <circle cx="92" cy="94" r="3.2" fill="#fff" stroke="none" />
          <circle cx="108" cy="98" r="3.2" fill="#fff" stroke="none" />
          <circle cx="99" cy="110" r="3.2" fill="#fff" stroke="none" />
        </g>
      </svg>
      <style>{`
        .seal__svg{ animation: seal-spin 26s linear infinite; }
        .seal__text{ font-family: var(--font-inter), system-ui, sans-serif;
          font-size: 12.5px; font-weight: 600; letter-spacing: 1.5px; }
        @keyframes seal-spin{ to{ transform: rotate(360deg); transform-origin: 50% 50%; } }
        @media (prefers-reduced-motion: reduce){ .seal__svg{ animation: none; } }
      `}</style>
    </div>
  );
}
