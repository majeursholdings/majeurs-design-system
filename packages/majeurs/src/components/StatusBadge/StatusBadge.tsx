import "./StatusBadge.css";

export type StatusTone = "green" | "amber" | "red" | "gray" | "blue" | "indigo";

export type StatusBadgeProps = {
  label: string;
  /** green maps to gold, red to black, gray to charcoal. Default gray. */
  tone?: StatusTone;
  /** "dot" (default) shows a leading dot; "pill" shows a sand pill with no dot. */
  variant?: "dot" | "pill";
  className?: string;
};

const TONE: Record<StatusTone, string> = {
  green: "gold",
  amber: "amber",
  red: "black",
  gray: "charcoal",
  blue: "blue",
  indigo: "indigo",
};

export function StatusBadge({ label, tone = "gray", variant = "dot", className }: StatusBadgeProps) {
  const cls = ["mjs-status", `mjs-status--${TONE[tone]}`, variant === "pill" && "mjs-status--pill", className]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={cls}>
      {variant === "pill" ? null : <i className="mjs-status__dot" aria-hidden="true" />}
      {label}
    </span>
  );
}
