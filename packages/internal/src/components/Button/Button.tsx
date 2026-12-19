import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode, type Ref } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "dangerSolid";
export type ButtonSize = "md" | "sm";

const VARIANT: Record<ButtonVariant, string> = {
  primary: "mji-btn--primary",
  secondary: "mji-btn--secondary",
  ghost: "mji-btn--ghost",
  danger: "mji-btn--danger",
  dangerSolid: "mji-btn--danger-solid",
};

type Common = {
  /** primary = the one main action per view; dangerSolid is a rare filled destructive confirm. */
  variant?: ButtonVariant;
  /** md is 40px tall, sm is 32px. */
  size?: ButtonSize;
  /** Square icon-only button. Pass an aria-label. */
  icon?: boolean;
  className?: string;
  children?: ReactNode;
};

export type ButtonProps = Common &
  (
    | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Common>)
    | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Common>)
  );

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(function Button(props, ref) {
  const { variant = "secondary", size = "md", icon, className, children, ...rest } = props as Common & Record<string, unknown>;
  const cls = ["mji-btn", VARIANT[variant], size === "sm" && "mji-btn--sm", icon && "mji-btn--icon", className]
    .filter(Boolean)
    .join(" ");
  if (typeof rest.href === "string") {
    return (
      <a ref={ref as Ref<HTMLAnchorElement>} className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  const { type = "button", ...btn } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button ref={ref as Ref<HTMLButtonElement>} type={type} className={cls} {...btn}>
      {children}
    </button>
  );
});
