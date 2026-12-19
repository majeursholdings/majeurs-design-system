import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./InternalCard.css";

export interface InternalCardProps {
  title?: ReactNode;
  /** Buttons or links on the right of the header. */
  actions?: ReactNode;
  /** No padding or gap: the body sits edge to edge (tables, lists). A header, if any, gets its own padded body wrapper. */
  flush?: boolean;
  children?: ReactNode;
  className?: string;
}

export function InternalCard({ title, actions, flush, children, className }: InternalCardProps) {
  const hasHead = title || actions;
  return (
    <section className={cx("mji mji-card", flush && "mji-card--flush", className)}>
      {hasHead ? (
        <div className="mji-card__head">
          {title ? <h3 className="mji-h3">{title}</h3> : null}
          {actions ? <div className="mji-card__actions">{actions}</div> : null}
        </div>
      ) : null}
      {flush && hasHead ? <div className="mji-card__body">{children}</div> : children}
    </section>
  );
}
