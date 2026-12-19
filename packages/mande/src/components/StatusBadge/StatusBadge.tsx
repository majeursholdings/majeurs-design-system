import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./StatusBadge.css";

export type StatusTone = "green" | "amber" | "red" | "gray" | "blue" | "indigo";

export type StatusBadgeProps = {
  label: string;
  tone?: StatusTone;
  /** dot (default) = coloured dot and text; pill = soft filled badge. */
  variant?: "dot" | "pill";
  className?: string;
};

/** Status for a table column or card: "• Inactive" dot style or a soft "In progress" pill. */
export function StatusBadge({ label, tone = "gray", variant = "dot", className }: StatusBadgeProps) {
  return (
    <span className={cx("mjm-status", `mjm-status--${tone}`, variant === "pill" && "mjm-status--pill", className)}>
      {variant === "pill" ? null : <i className="mjm-status__dot" aria-hidden="true" />}
      {label}
    </span>
  );
}
