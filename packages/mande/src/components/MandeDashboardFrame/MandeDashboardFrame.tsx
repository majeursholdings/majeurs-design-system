import type { CSSProperties, ReactNode } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./MandeDashboardFrame.css";

export type MandeDashboardFrameProps = {
  /** Usually a MandeDashboardSidebar. */
  sidebar?: ReactNode;
  /** Usually a MandeTopbarControls. */
  topbar?: ReactNode;
  /** Rendered above the page content inside <main> (banners, alerts). */
  beforeContent?: ReactNode;
  children?: ReactNode;
  /** Minimum height of the frame (CSS value). */
  height?: CSSProperties["minHeight"];
  className?: string;
};

/** The shell of every Mande dashboard: sidebar on the left, a column with the top bar above, and the page on a light grey ground. */
export function MandeDashboardFrame({ sidebar, topbar, beforeContent, children, height, className }: MandeDashboardFrameProps) {
  return (
    <div className={cx("mjm mjm-frame", className)} style={height ? { minHeight: height } : undefined}>
      {sidebar}
      <div className="mjm-frame__col">
        {topbar}
        <main className="mjm-frame__main">
          {beforeContent}
          {children}
        </main>
      </div>
    </div>
  );
}
