import type { CSSProperties } from "react";
import { cx } from "../../lib/cx";
import "./Skeleton.css";

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  /** Fully rounded, for avatars. */
  circle?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Loading placeholder. Decorative: hidden from assistive tech, so announce loading state elsewhere. */
export function Skeleton({ width = "100%", height = 16, circle, className, style }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cx("mji-skeleton", circle && "mji-skeleton--circle", className)}
      style={{ width, height, ...style }}
    />
  );
}
