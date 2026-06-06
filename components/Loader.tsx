"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Olivia's signature loader (LIGHT).
 *
 * Plays on every page load - no sessionStorage gating.
 * Phases:
 *   1. wordmark + tagline fade in
 *   2. green line-art pizzeria motifs stroke-draw in (staggered)
 *   3. key shapes fill with green
 *   4. a pizza-cutter wheel sweeps diagonally and slices the loader away
 *      (animated clip-path) to reveal the page.
 *
 * ~3s, skippable, full prefers-reduced-motion fallback, decorative/aria-hidden,
 * lightweight inline SVG only, non-blocking.
 */
export default function Loader() {
  const [phase, setPhase] = useState<"playing" | "leaving" | "done">("playing");
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const leaveTimer = useRef<number | null>(null);

  // Lock scroll while the loader is on screen.
  useEffect(() => {
    if (phase === "done") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [phase]);

  useEffect(() => {
    // Own scroll position while the intro plays so the browser never restores
    // a previous scroll offset behind the loader. Always start at the top.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);

    // Natural completion: kick off the slice, then unmount.
    const total = mq.matches ? 700 : 2550; // when the slice begins
    const startLeave = window.setTimeout(() => beginLeave(), total);
    return () => window.clearTimeout(startLeave);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function beginLeave() {
    // Guarantee the revealed page opens at the hero, not wherever the
    // document happened to be.
    window.scrollTo(0, 0);
    setPhase((p) => (p === "playing" ? "leaving" : p));
  }

  // Once leaving, remove from the DOM after the wipe finishes.
  useEffect(() => {
    if (phase !== "leaving") return;
    leaveTimer.current = window.setTimeout(
      () => setPhase("done"),
      reduced ? 360 : 760,
    );
    return () => {
      if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    };
  }, [phase, reduced]);

  function skip() {
    if (phase === "playing") beginLeave();
  }

  if (phase === "done") return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-phase={phase}
      data-reduced={reduced ? "true" : "false"}
      className="ol-loader"
      onClick={skip}
    >
      <div className="ol-loader__panel">
        <PizzaScene />

        <div className="ol-loader__center">
          <span className="ol-loader__script">Olivia&rsquo;s</span>
          <span className="ol-loader__tag">
            <i /> Neapolitan Pizzeria <i />
          </span>
        </div>

        <Cutter />
      </div>

      <button
        type="button"
        className="ol-loader__skip"
        onClick={(e) => {
          e.stopPropagation();
          skip();
        }}
      >
        Skip intro
      </button>

      <LoaderStyles />
    </div>
  );
}

/* ----------------------------- The motif field ---------------------------- */

function PizzaScene() {
  return (
    <svg
      className="ol-scene"
      viewBox="0 0 1200 760"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      {/* scattered checkerboard accents */}
      <g className="ol-fill" style={{ "--d": "1.7s" } as React.CSSProperties}>
        <Checker x={88} y={96} s={17} />
        <Checker x={1010} y={520} s={15} />
      </g>

      {/* whole pizza - top left */}
      <g
        className="ol-draw"
        style={{ "--d": "0.45s" } as React.CSSProperties}
        transform="translate(250 180)"
      >
        <circle cx="0" cy="0" r="118" pathLength={1} className="p" />
        <circle cx="0" cy="0" r="96" pathLength={1} className="p" />
        <g className="ol-fill" style={{ "--d": "1.85s" } as React.CSSProperties}>
          <circle cx="-44" cy="-30" r="11" className="dot" />
          <circle cx="34" cy="-44" r="11" className="dot" />
          <circle cx="50" cy="26" r="11" className="dot" />
          <circle cx="-20" cy="44" r="11" className="dot" />
          <circle cx="-58" cy="30" r="9" className="dot" />
          <circle cx="8" cy="2" r="10" className="dot" />
        </g>
      </g>

      {/* slice - top right */}
      <g
        className="ol-draw"
        style={{ "--d": "0.85s" } as React.CSSProperties}
        transform="translate(905 150) rotate(14)"
      >
        <path
          d="M0 -120 L78 70 Q0 108 -78 70 Z"
          pathLength={1}
          className="p"
        />
        <path d="M-44 38 L44 38" pathLength={1} className="p thin" />
        <g className="ol-fill" style={{ "--d": "2s" } as React.CSSProperties}>
          <circle cx="-18" cy="-6" r="9" className="dot" />
          <circle cx="22" cy="20" r="9" className="dot" />
          <circle cx="-2" cy="52" r="8" className="dot" />
        </g>
      </g>

      {/* rolling pin - mid left */}
      <g
        className="ol-draw"
        style={{ "--d": "1.15s" } as React.CSSProperties}
        transform="translate(150 560) rotate(-22)"
      >
        <rect x="-110" y="-26" width="220" height="52" rx="26" pathLength={1} className="p" />
        <path d="M-110 0 L-168 0 M110 0 L168 0" pathLength={1} className="p" />
        <path d="M-168 -14 L-168 14 M168 -14 L168 14" pathLength={1} className="p thin" />
      </g>

      {/* tomato - bottom left */}
      <g
        className="ol-draw"
        style={{ "--d": "1.0s" } as React.CSSProperties}
        transform="translate(420 600)"
      >
        <circle cx="0" cy="6" r="58" pathLength={1} className="p" />
        <path
          d="M-22 -42 L-2 -18 M0 -46 L0 -16 M22 -42 L2 -18"
          pathLength={1}
          className="p thin"
        />
        <g className="ol-fill" style={{ "--d": "2.05s" } as React.CSSProperties}>
          <circle cx="0" cy="6" r="58" className="tomatoFill" />
        </g>
      </g>

      {/* basil sprig - bottom center */}
      <g
        className="ol-draw"
        style={{ "--d": "1.3s" } as React.CSSProperties}
        transform="translate(505 668)"
      >
        <path d="M0 40 L0 -20" pathLength={1} className="p thin" />
        <path
          d="M0 6 Q-46 -8 -36 -52 Q4 -44 0 6 Z"
          pathLength={1}
          className="p"
        />
        <path
          d="M0 -2 Q46 -16 36 -60 Q-4 -52 0 -2 Z"
          pathLength={1}
          className="p"
        />
        <g className="ol-fill" style={{ "--d": "2.15s" } as React.CSSProperties}>
          <path d="M0 6 Q-46 -8 -36 -52 Q4 -44 0 6 Z" className="leafFill" />
          <path d="M0 -2 Q46 -16 36 -60 Q-4 -52 0 -2 Z" className="leafFill" />
        </g>
      </g>

      {/* wood-fired oven - bottom right */}
      <g
        className="ol-draw"
        style={{ "--d": "1.45s" } as React.CSSProperties}
        transform="translate(960 590)"
      >
        <path
          d="M-150 70 L-150 8 A150 130 0 0 1 150 8 L150 70 Z"
          pathLength={1}
          className="p"
        />
        <path d="M-150 70 L150 70" pathLength={1} className="p" />
        <path
          d="M-72 70 L-72 22 A72 64 0 0 1 72 22 L72 70 Z"
          pathLength={1}
          className="p"
        />
        <path d="M-44 -54 Q-32 -86 -12 -64 M30 -70 Q44 -104 64 -80" pathLength={1} className="p thin smoke" />
        <g className="ol-fill" style={{ "--d": "2.2s" } as React.CSSProperties}>
          <path d="M-72 70 L-72 22 A72 64 0 0 1 72 22 L72 70 Z" className="mouthFill" />
        </g>
      </g>

      {/* --- central band motifs: kept inside x≈440-780 so they stay visible
             on portrait/mobile (where the landscape field is cropped to the
             middle), framing the centred wordmark top and bottom. --- */}

      {/* whole pizza - top centre */}
      <g
        className="ol-draw"
        style={{ "--d": "0.6s" } as React.CSSProperties}
        transform="translate(560 128)"
      >
        <circle cx="0" cy="0" r="62" pathLength={1} className="p" />
        <circle cx="0" cy="0" r="49" pathLength={1} className="p" />
        <g className="ol-fill" style={{ "--d": "1.9s" } as React.CSSProperties}>
          <circle cx="-24" cy="-14" r="7" className="dot" />
          <circle cx="18" cy="-22" r="7" className="dot" />
          <circle cx="26" cy="14" r="7" className="dot" />
          <circle cx="-12" cy="22" r="6" className="dot" />
        </g>
      </g>

      {/* slice - top centre-right */}
      <g
        className="ol-draw"
        style={{ "--d": "0.95s" } as React.CSSProperties}
        transform="translate(712 212) rotate(-16)"
      >
        <path d="M0 -74 L48 44 Q0 66 -48 44 Z" pathLength={1} className="p" />
        <path d="M-26 24 L26 24" pathLength={1} className="p thin" />
        <g className="ol-fill" style={{ "--d": "2.05s" } as React.CSSProperties}>
          <circle cx="-10" cy="2" r="6" className="dot" />
          <circle cx="14" cy="18" r="6" className="dot" />
        </g>
      </g>

      {/* slice - bottom centre */}
      <g
        className="ol-draw"
        style={{ "--d": "1.2s" } as React.CSSProperties}
        transform="translate(640 700) rotate(150)"
      >
        <path d="M0 -66 L44 40 Q0 60 -44 40 Z" pathLength={1} className="p" />
        <g className="ol-fill" style={{ "--d": "2.1s" } as React.CSSProperties}>
          <circle cx="-8" cy="0" r="6" className="dot" />
          <circle cx="12" cy="16" r="6" className="dot" />
        </g>
      </g>

      {/* whole pizza - bottom centre-right */}
      <g
        className="ol-draw"
        style={{ "--d": "1.5s" } as React.CSSProperties}
        transform="translate(752 694)"
      >
        <circle cx="0" cy="0" r="56" pathLength={1} className="p" />
        <circle cx="0" cy="0" r="44" pathLength={1} className="p" />
        <g className="ol-fill" style={{ "--d": "2.25s" } as React.CSSProperties}>
          <circle cx="-22" cy="-10" r="6.5" className="dot" />
          <circle cx="16" cy="-18" r="6.5" className="dot" />
          <circle cx="20" cy="14" r="6.5" className="dot" />
          <circle cx="-8" cy="18" r="6" className="dot" />
        </g>
      </g>

      {/* small drifting flour dots */}
      <g className="ol-fill" style={{ "--d": "1.9s" } as React.CSSProperties}>
        <circle cx="470" cy="250" r="5" className="dot" />
        <circle cx="772" cy="430" r="5" className="dot" />
        <circle cx="690" cy="560" r="4" className="dot" />
      </g>
    </svg>
  );
}

function Checker({ x, y, s }: { x: number; y: number; s: number }) {
  const cells: React.ReactElement[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if ((r + c) % 2 === 0) {
        cells.push(
          <rect key={`${r}-${c}`} x={x + c * s} y={y + r * s} width={s} height={s} />,
        );
      }
    }
  }
  return <g className="checkAccent">{cells}</g>;
}

/* The pizza-cutter wheel that sweeps the slice. */
function Cutter() {
  return (
    <svg className="ol-cutter" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <g stroke="var(--accent-deep)" strokeWidth="4" strokeLinecap="round">
        <circle cx="42" cy="78" r="30" fill="#fff" />
        <circle cx="42" cy="78" r="6" fill="var(--accent-deep)" stroke="none" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={42 + Math.cos(a) * 16}
              y1={78 + Math.sin(a) * 16}
              x2={42 + Math.cos(a) * 28}
              y2={78 + Math.sin(a) * 28}
              strokeWidth="2.5"
            />
          );
        })}
        {/* handle */}
        <path d="M64 56 L96 22" strokeWidth="9" />
        <rect x="92" y="10" width="26" height="16" rx="8" transform="rotate(-47 105 18)" fill="var(--accent-deep)" stroke="none" />
      </g>
    </svg>
  );
}

/* ------------------------------ Scoped styles ----------------------------- */

function LoaderStyles() {
  return (
    <style>{`
      .ol-loader{
        position:fixed; inset:0; z-index:100;
        display:grid; place-items:center;
        cursor:pointer;
      }
      .ol-loader__panel{
        position:absolute; inset:0; overflow:hidden;
        background:
          radial-gradient(120% 90% at 50% 38%, #fdfbf4 0%, var(--bg) 60%, #efe7d4 100%);
        clip-path: polygon(0 0, 140% 0, 140% 140%, 0 140%);
      }
      .ol-loader[data-phase="leaving"] .ol-loader__panel{
        animation: ol-slice 0.72s cubic-bezier(0.7,0,0.3,1) forwards;
      }

      .ol-scene{ position:absolute; inset:0; width:100%; height:100%;
        color:var(--accent); opacity:0.9; }
      .ol-scene .p{ stroke:var(--accent); stroke-width:3.2; stroke-linecap:round; stroke-linejoin:round; }
      .ol-scene .thin{ stroke-width:2.2; }
      .ol-scene .smoke{ opacity:0.7; }
      .ol-scene .dot{ fill:var(--accent); }
      .ol-scene .tomatoFill{ fill:var(--tomato); opacity:0.16; }
      .ol-scene .leafFill{ fill:var(--accent); opacity:0.18; }
      .ol-scene .mouthFill{ fill:var(--accent-deep); opacity:0.12; }
      .ol-scene .checkAccent rect{ fill:var(--accent); }

      /* Phase 2 - stroke draw */
      .ol-draw .p{ stroke-dasharray:1; stroke-dashoffset:1;
        animation: ol-dash 0.95s cubic-bezier(0.65,0,0.35,1) forwards;
        animation-delay: var(--d, 0.4s); }

      /* Phase 3 - fills appear */
      .ol-fill{ opacity:0; animation: ol-fade 0.55s ease forwards; animation-delay: var(--d, 1.8s); }

      .ol-loader__center{
        position:absolute; inset:0; z-index:2; text-align:center; padding:0 1.5rem;
        display:flex; flex-direction:column; align-items:center; justify-content:center;
        gap:0.65rem; pointer-events:none;
      }
      .ol-loader__script{
        font-family: var(--font-script), cursive;
        color:var(--accent); line-height:1;
        font-size:clamp(3rem, 11vw, 6rem);
        opacity:0; transform: translateY(14px) scale(0.96);
        animation: ol-rise 0.85s cubic-bezier(0.22,1,0.36,1) forwards;
        text-shadow: 0 1px 0 rgba(255,255,255,0.6);
      }
      .ol-loader__tag{
        display:inline-flex; align-items:center; gap:0.7rem;
        font-family: var(--font-inter), system-ui, sans-serif;
        text-transform:uppercase; letter-spacing:0.42em;
        font-weight:600; font-size:clamp(0.6rem,1.6vw,0.82rem);
        color:var(--accent); opacity:0; padding-left:0.42em;
        animation: ol-fade 0.7s ease forwards 0.42s;
      }
      .ol-loader__tag i{
        width:34px; height:6px; display:inline-block;
        background:
          conic-gradient(var(--accent) 0 25%, transparent 0 50%, var(--accent) 0 75%, transparent 0);
        background-size:6px 6px;
        opacity:0.85;
      }

      .ol-cutter{
        position:absolute; z-index:3; width:clamp(58px,9vw,104px); height:auto;
        left:-14%; top:-16%; opacity:0;
      }
      .ol-loader[data-phase="leaving"] .ol-cutter{
        animation: ol-cut 0.72s cubic-bezier(0.7,0,0.3,1) forwards;
      }

      .ol-loader__skip{
        position:absolute; z-index:4; bottom:clamp(1.2rem,4vh,2.4rem);
        left:50%; transform:translateX(-50%);
        font-family: var(--font-inter), system-ui, sans-serif;
        font-size:0.72rem; letter-spacing:0.18em; text-transform:uppercase;
        font-weight:600; color:var(--accent);
        background:rgba(255,255,255,0.7); border:1px solid var(--accent);
        border-radius:999px; padding:0.5rem 1.1rem; cursor:pointer;
        opacity:0; animation: ol-fade 0.5s ease forwards 1s;
        backdrop-filter: blur(4px);
      }
      .ol-loader__skip:hover{ background:var(--accent); color:#fff; }

      @keyframes ol-dash{ to{ stroke-dashoffset:0; } }
      @keyframes ol-fade{ from{opacity:0} to{opacity:1} }
      @keyframes ol-rise{
        to{ opacity:1; transform: translateY(0) scale(1); }
      }
      @keyframes ol-slice{
        0%{ clip-path: polygon(0 0, 140% 0, 140% 140%, 0 140%); }
        100%{ clip-path: polygon(-30% -30%, -30% -30%, -150% 200%, -160% 180%); }
      }
      @keyframes ol-cut{
        0%{ left:-16%; top:-18%; opacity:0; transform: rotate(0deg); }
        12%{ opacity:1; }
        100%{ left:112%; top:118%; opacity:1; transform: rotate(540deg); }
      }

      /* Reduced motion - no draw / no slice, gentle fade only. */
      .ol-loader[data-reduced="true"] .ol-draw .p{ animation:none; stroke-dashoffset:0; }
      .ol-loader[data-reduced="true"] .ol-fill{ animation:none; opacity:1; }
      .ol-loader[data-reduced="true"] .ol-loader__script{ animation:none; opacity:1; transform:none; }
      .ol-loader[data-reduced="true"] .ol-loader__tag,
      .ol-loader[data-reduced="true"] .ol-loader__skip{ animation:none; opacity:1; }
      .ol-loader[data-reduced="true"] .ol-cutter{ display:none; }
      .ol-loader[data-reduced="true"][data-phase="leaving"] .ol-loader__panel{
        animation: ol-fadeout 0.34s ease forwards;
        clip-path:none;
      }
      .ol-loader[data-reduced="true"][data-phase="leaving"]{
        animation: ol-fadeout 0.34s ease forwards;
      }
      @keyframes ol-fadeout{ to{ opacity:0; } }
    `}</style>
  );
}
