import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "outline" | "secondary" | "ghost" | "onDark" | "brown" | "whatsapp";

type ButtonOwnProps = {
  variant?: ButtonVariant;
  size?: "md" | "sm";
  /** Full-width block button. */
  block?: boolean;
  /** Append an arrow that slides 4px on hover. */
  arrow?: boolean;
  className?: string;
  children?: ReactNode;
};

export type ButtonProps = ButtonOwnProps &
  (
    | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonOwnProps | "href">)
    | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps>)
  );

const VARIANT: Record<ButtonVariant, string> = {
  primary: "mjs-btn--primary",
  outline: "mjs-btn--outline",
  secondary: "mjs-btn--secondary",
  ghost: "mjs-btn--ghost",
  onDark: "mjs-btn--on-dark",
  brown: "mjs-btn--brown",
  whatsapp: "mjs-btn--whatsapp",
};

/** Square, uppercase Majeurs button. Renders an <a> when `href` is set, otherwise a <button>. */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", block, arrow, className, children, ...rest } = props;
  const cls = ["mjs-btn", VARIANT[variant], size === "sm" && "mjs-btn--sm", block && "mjs-btn--block", className]
    .filter(Boolean)
    .join(" ");
  const arrowEl = arrow ? (
    <span className="mjs-btn__arrow" aria-hidden="true">
      →
    </span>
  ) : null;
  if (props.href !== undefined) {
    return (
      <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} className={cls}>
        {children}
        {arrowEl}
      </a>
    );
  }
  const { type = "button", ...btn } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button {...btn} type={type} className={cls}>
      {children}
      {arrowEl}
    </button>
  );
}
