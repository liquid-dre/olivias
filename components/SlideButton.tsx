import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/**
 * Olivia's CTA button: a rounded slide-fill button (themed light/green).
 *
 * Variants pick colours so contrast passes WCAG AA on every surface:
 *  - `primary`       solid green on light surfaces (deepens on hover)
 *  - `outline`       green outline on light surfaces (fills green on hover)
 *  - `onAccentSolid` cream fill on green surfaces (primary action on green)
 *  - `onAccent`      cream outline on green surfaces (secondary on green)
 *
 * Renders as a <button>, a Next <Link>, or an <a> depending on `href`.
 * Slide + scale motion lives in globals.css (.slidebtn), with a full
 * prefers-reduced-motion fallback (colour change only).
 */

export type SlideVariant = "primary" | "outline" | "onAccentSolid" | "onAccent";
type Size = "sm" | "md";

type CommonProps = {
  children: ReactNode;
  variant?: SlideVariant;
  size?: Size;
  icon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
};

type ButtonProps = CommonProps & {
  href?: undefined;
  type?: "button" | "submit";
  onClick?: () => void;
};

type LinkProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

type Props = ButtonProps | LinkProps;

const VARIANT_VARS: Record<SlideVariant, CSSProperties> = {
  primary: {
    "--sb-border": "var(--accent)",
    "--sb-bg": "var(--accent)",
    "--sb-text": "#ffffff",
    "--sb-fill": "var(--accent-deep)",
    "--sb-hover-text": "#ffffff",
    "--sb-focus": "var(--accent-deep)",
  } as CSSProperties,
  outline: {
    "--sb-border": "rgba(30,86,49,0.40)",
    "--sb-bg": "transparent",
    "--sb-text": "var(--accent)",
    "--sb-fill": "var(--accent)",
    "--sb-hover-text": "var(--bg)",
    "--sb-focus": "var(--accent)",
  } as CSSProperties,
  onAccentSolid: {
    "--sb-border": "var(--bg)",
    "--sb-bg": "var(--bg)",
    "--sb-text": "var(--accent-deep)",
    "--sb-fill": "#ffffff",
    "--sb-hover-text": "var(--accent-deep)",
    "--sb-focus": "#ffffff",
  } as CSSProperties,
  onAccent: {
    "--sb-border": "rgba(247,243,233,0.55)",
    "--sb-bg": "transparent",
    "--sb-text": "var(--bg)",
    "--sb-fill": "var(--bg)",
    "--sb-hover-text": "var(--accent-deep)",
    "--sb-focus": "#ffffff",
  } as CSSProperties,
};

const SIZES: Record<Size, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-6 py-3.5 text-[0.95rem]",
};

function isExternal(href: string) {
  return /^(https?:|tel:|mailto:|wa\.me)/.test(href) || href.startsWith("//");
}

export default function SlideButton(props: Props) {
  const {
    children,
    variant = "primary",
    size = "md",
    icon,
    fullWidth = false,
    className = "",
  } = props;

  const cls = `slidebtn ${SIZES[size]} ${fullWidth ? "w-full" : ""} ${className}`;
  const style = VARIANT_VARS[variant];

  const inner = (
    <>
      {icon}
      <span>{children}</span>
    </>
  );

  if (props.href === undefined) {
    return (
      <button
        type={props.type ?? "button"}
        onClick={props.onClick}
        className={cls}
        style={style}
      >
        {inner}
      </button>
    );
  }

  if (isExternal(props.href)) {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        className={cls}
        style={style}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={props.href} onClick={props.onClick} className={cls} style={style}>
      {inner}
    </Link>
  );
}
