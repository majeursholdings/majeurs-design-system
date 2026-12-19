import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import "../../styles/base.css";
import "./CtaLink.css";

export type CtaVariant = "primary" | "outline" | "light" | "outlineLight" | "small" | "hero" | "outlineInk" | "dark" | "whatsapp" | "text";

export type CtaLinkProps = {
  variant?: CtaVariant;
  /** Button text. `children` is used when omitted. */
  label?: ReactNode;
  children?: ReactNode;
  href?: string;
  /** Show the sliding arrow (always on for "hero"; always shown for "text"). */
  arrow?: boolean;
  block?: boolean;
  /** Leading icon. */
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement> & ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "className" | "children">;

const V: Record<string, string> = {
  primary: "mjs-cta--primary",
  outline: "mjs-cta--outline",
  light: "mjs-cta--light",
  outlineLight: "mjs-cta--outline-light",
  small: "mjs-cta--small",
  hero: "mjs-cta--hero",
  outlineInk: "mjs-cta--outline-ink",
  dark: "mjs-cta--dark",
  whatsapp: "mjs-cta--whatsapp",
};

function Arrow({ size, sw, cls }: { size: number; sw: number; cls: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls}>
      <path d="M18 8L22 12L18 16" />
      <path d="M2 12H22" />
    </svg>
  );
}

/** A link (or button when `href` is omitted) styled as a Majeurs call to action, or a bronze text link. */
export function CtaLink({ variant = "primary", label, children, href, arrow, block, icon, className, onClick, ...rest }: CtaLinkProps) {
  const content = label ?? children;
  if (variant === "text") {
    return (
      <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} href={href ?? "#"} className={["mjs-textlink", className].filter(Boolean).join(" ")} onClick={onClick}>
        {content}
        <Arrow size={16} sw={1.5} cls="mjs-textlink__ic" />
      </a>
    );
  }
  const cls = ["mjs-cta", V[variant], block && "mjs-cta--block", className].filter(Boolean).join(" ");
  const inner = (
    <>
      {icon}
      {content}
      {arrow || variant === "hero" ? <Arrow size={variant === "hero" ? 24 : 20} sw={2} cls="mjs-cta__arrow" /> : null}
    </>
  );
  if (href === undefined) {
    return (
      <button {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} type="button" className={cls} onClick={onClick}>
        {inner}
      </button>
    );
  }
  return (
    <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} href={href} className={cls} onClick={onClick}>
      {inner}
    </a>
  );
}
