"use client";

import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import { renderIcon, type MjmIconName } from "../../lib/icons";
import { Logo } from "../Logo/Logo";
import "../../styles/base.css";
import "./MandeDashboardSidebar.css";

export type MandeSidebarItem = {
  label: string;
  href?: string;
  /** Built-in icon name or your own icon node. */
  icon?: MjmIconName | ReactNode;
  isActive?: boolean;
  /** Waiting count shown as a red pill. */
  badge?: number | string;
  children?: MandeSidebarItem[];
};

export type MandeDashboardSidebarProps = {
  items: MandeSidebarItem[];
  /** Called when a link is clicked; call preventDefault in your router handler if needed. */
  onNavigate?: (item: MandeSidebarItem) => void;
  /** Replaces the default Logout row. Pass `null` to hide it. */
  logout?: ReactNode;
  /** A node shown above the platform name (e.g. a standing card). */
  standing?: ReactNode;
  platformName?: string;
  homeHref?: string;
  className?: string;
};

function Row({ item, nested, onNavigate }: { item: MandeSidebarItem; nested?: boolean; onNavigate?: (i: MandeSidebarItem) => void }) {
  return (
    <a
      href={item.href ?? "#"}
      aria-current={item.isActive ? "page" : undefined}
      onClick={onNavigate ? () => onNavigate(item) : undefined}
      className={cx("mjm-side__row", nested && "mjm-side__row--nested", item.isActive ? "mjm-side__row--active" : "mjm-side__row--idle")}
    >
      {renderIcon(item.icon ?? "dash", nested ? 16 : 20, 1.75, "mjm-side__icon")}
      {item.label}
      {item.badge ? (
        <span className="mjm-side__badge">
          {item.badge}
          <span className="mjm-sr"> waiting</span>
        </span>
      ) : null}
    </a>
  );
}

/** The fixed-width left navigation of every Mande dashboard: logo, sections with optional sub-pages, Logout and the platform name. */
export function MandeDashboardSidebar({ items, onNavigate, logout, standing, platformName = "Platform", homeHref = "/", className }: MandeDashboardSidebarProps) {
  return (
    <aside className={cx("mjm mjm-side", className)}>
      <div className="mjm-side__top">
        <div className="mjm-side__logo">
          <a href={homeHref} aria-label="MANDE, go to your dashboard" className="mjm-side__logolink">
            <Logo format="text" />
          </a>
        </div>
        <nav className="mjm-side__nav" aria-label="Dashboard">
          {items.map((it) => (
            <div key={it.label} className="mjm-side__group">
              <Row item={it} onNavigate={onNavigate} />
              {it.children && it.children.length ? (
                <div className="mjm-side__kids">
                  <span className="mjm-side__guide" aria-hidden="true" />
                  {it.children.map((c) => (
                    <Row key={c.label} item={c} nested onNavigate={onNavigate} />
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
      </div>
      <div className="mjm-side__bottom">
        {logout === undefined ? (
          <a href="/logout" className="mjm-side__row mjm-side__row--idle">
            {renderIcon("out", 20, 1.75, "mjm-side__icon")}
            Logout
          </a>
        ) : (
          logout
        )}
        {standing ? <div className="mjm-side__standing">{standing}</div> : null}
        <p className="mjm-side__platform">{platformName}</p>
      </div>
    </aside>
  );
}
