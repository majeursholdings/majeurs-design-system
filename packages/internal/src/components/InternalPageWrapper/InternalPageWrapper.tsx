import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./InternalPageWrapper.css";

export interface InternalPageWrapperProps {
  children?: ReactNode;
  className?: string;
}

/** Vertical stack with the 24px page rhythm. Put InternalPageTitle first, then cards. */
export function InternalPageWrapper({ children, className }: InternalPageWrapperProps) {
  return <div className={cx("mji mji-pw", className)}>{children}</div>;
}
