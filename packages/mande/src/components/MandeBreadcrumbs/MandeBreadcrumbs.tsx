import { Fragment } from "react";
import { cx } from "../../lib/cx";
import { MjmIcon } from "../../lib/icons";
import "../../styles/base.css";
import "./MandeBreadcrumbs.css";

export type MandeCrumb = { label: string; href?: string };

export type MandeBreadcrumbsProps = {
  items: MandeCrumb[];
  className?: string;
};

/** Shows where a page sits in the shop; the last crumb is the page itself and is not a link. */
export function MandeBreadcrumbs({ items, className }: MandeBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cx("mjm", className)}>
      <ol className="mjm-crumbs">
        {items.map((it, i) => (
          <Fragment key={it.label + i}>
            <li>
              {i > 0 ? <MjmIcon name="right" size={14} /> : null}
              {it.href && i < items.length - 1 ? <a href={it.href}>{it.label}</a> : <span aria-current={i === items.length - 1 ? "page" : undefined}>{it.label}</span>}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
