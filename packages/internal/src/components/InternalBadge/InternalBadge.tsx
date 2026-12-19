import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./InternalBadge.css";

export type InternalBadgeVariant = "neutral" | "info" | "success" | "warning" | "danger";

export interface InternalBadgeProps {
  variant?: InternalBadgeVariant;
  /** Render the plain grey chip (no dot, 4px radius) instead of a status badge. */
  chip?: boolean;
  children?: ReactNode;
  className?: string;
}

/** Status pill (dot + label) or neutral chip. The label always carries the meaning; colour is never the only signal. */
export function InternalBadge({ variant = "neutral", chip, children, className }: InternalBadgeProps) {
  if (chip) return <span className={cx("mji mji-chip", className)}>{children}</span>;
  return (
    <span className={cx("mji mji-badge", `mji-badge--${variant}`, className)}>
      <span className="mji-badge__dot" aria-hidden="true" />
      {children}
    </span>
  );
}
