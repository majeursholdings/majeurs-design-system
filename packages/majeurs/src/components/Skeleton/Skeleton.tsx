import type { CSSProperties } from "react";
import "./Skeleton.css";

export type SkeletonProps = {
  width?: number | string;
  height?: number | string;
  /** Fully rounded (avatars, dots). Square by default. */
  circle?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** Loading placeholder: sand at 50%, square corners, soft pulse. */
export function Skeleton({ width = "100%", height = 16, circle, className, style }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={["mjs-skeleton", className].filter(Boolean).join(" ")}
      style={{ width, height, ...(circle ? { borderRadius: "var(--radius-full)" } : null), ...style }}
    />
  );
}
