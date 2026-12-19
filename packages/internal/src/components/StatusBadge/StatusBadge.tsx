import type { ReactNode } from "react";
import { InternalBadge, type InternalBadgeVariant } from "../InternalBadge/InternalBadge";

export type StatusTone = InternalBadgeVariant;

export interface StatusBadgeProps {
  /** neutral (default), info, success, warning or danger. */
  tone?: StatusTone;
  /** The status text. Colour is never the only signal, so always pass a label. */
  children: ReactNode;
  className?: string;
}

/** A status pill for a table cell (wraps InternalBadge with the table-status tones). */
export function StatusBadge({ tone = "neutral", children, className }: StatusBadgeProps) {
  return (
    <InternalBadge variant={tone} className={className}>
      {children}
    </InternalBadge>
  );
}
