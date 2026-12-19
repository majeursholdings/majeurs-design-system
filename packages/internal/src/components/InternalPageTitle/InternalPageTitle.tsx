import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import { InternalBadge, type InternalBadgeVariant } from "../InternalBadge/InternalBadge";
import "../../styles/base.css";
import "./InternalPageTitle.css";

export interface Breadcrumb {
  label: string;
  href?: string;
}

export interface InternalPageTitleProps {
  pageTitle: string;
  pageDescription?: string;
  /** Last item is the current page. */
  breadcrumbs?: Breadcrumb[];
  badge?: { label: string; variant?: InternalBadgeVariant };
  /** Buttons on the right (the view's primary action). */
  actions?: ReactNode;
  className?: string;
}

export function InternalPageTitle({ pageTitle, pageDescription, breadcrumbs = [], badge, actions, className }: InternalPageTitleProps) {
  return (
    <div className={cx("mji mji-pt", className)}>
      <div className="mji-pt__main">
        {breadcrumbs.length ? (
          <nav aria-label="Breadcrumb">
            <ol className="mji-pt__crumbs">
              {breadcrumbs.map((c, i) => {
                const cur = i === breadcrumbs.length - 1;
                return (
                  <li key={c.label + i}>
                    {c.href && !cur ? (
                      <a href={c.href} className="mji-link">
                        {c.label}
                      </a>
                    ) : (
                      <span aria-current={cur ? "page" : undefined}>{c.label}</span>
                    )}
                    {!cur ? <span aria-hidden="true">/</span> : null}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}
        <div className="mji-pt__row">
          <h1 className="mji-h1">{pageTitle}</h1>
          {badge ? <InternalBadge variant={badge.variant}>{badge.label}</InternalBadge> : null}
        </div>
        {pageDescription ? <p className="mji-pt__desc">{pageDescription}</p> : null}
      </div>
      {actions ? <div className="mji-pt__actions">{actions}</div> : null}
    </div>
  );
}
