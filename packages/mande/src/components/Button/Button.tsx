import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

type ButtonOwnProps = {
  /** primary = green, secondary = red, outline, ghost. Default primary. */
  variant?: ButtonVariant;
  /** md = 32px (default), sm = 28px. */
  size?: "md" | "sm";
  /** Stretch to the full width of the container. */
  block?: boolean;
  className?: string;
  children?: ReactNode;
};

export type ButtonProps = ButtonOwnProps &
  (
    | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps>)
    | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonOwnProps>)
  );

/** The Mande button: 8px radius, 14px/500, 32px tall, sentence case. Renders an <a> when `href` is set. */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", block, className, children, ...rest } = props;
  const cls = cx("mjm-btn", `mjm-btn--${variant}`, size === "sm" && "mjm-btn--sm", block && "mjm-btn--block", className);
  if (typeof rest.href === "string") {
    return (
      <a className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  const btn = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={cls} {...btn}>
      {children}
    </button>
  );
}
