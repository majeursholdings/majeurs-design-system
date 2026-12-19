import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./Skeleton.css";

export type SkeletonProps = {
  width?: number | string;
  height?: number | string;
  /** Fully round (avatars). */
  circle?: boolean;
  className?: string;
};

/** Loading placeholder: grey-300, 6px radius, soft pulse (static when reduced motion is requested). */
export function Skeleton({ width = "100%", height = 16, circle, className }: SkeletonProps) {
  return <span aria-hidden="true" className={cx("mjm-skel", "mjm-skeleton", className)} style={{ width, height, ...(circle ? { borderRadius: 9999 } : null) }} />;
}
