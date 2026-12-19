"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { cx, useControllable } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import { useMotion } from "../../lib/motion";
import { Logo } from "../Logo/Logo";
import { NavLink, SidebarFooter, Wordmark, navFor, type InternalRole, type NavKey } from "./shell";
import "../../styles/base.css";
import "./InternalSidebar.css";

export type { InternalRole, NavKey };

export interface InternalSidebarProps {
  role?: InternalRole;
  active?: NavKey;
  defaultActive?: NavKey;
  onNavigate?: (key: NavKey) => void;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onToggleCollapsed?: (collapsed: boolean) => void;
  /** Waiting counts per nav key (shown as a badge). */
  counts?: Partial<Record<NavKey, number>>;
  /** Unread notifications on the bell. */
  unread?: number;
  userName?: string;
  userRole?: string;
  dark?: boolean;
  onThemeChange?: (dark: boolean) => void;
  onSignOut?: () => void;
  /** Height in px or CSS length. Default fills its container. */
  height?: number | string;
  className?: string;
}

/** Desktop app navigation: role-filtered groups, collapsible to a 64px rail, notifications bell, settings, dark-mode switch and user. */
export function InternalSidebar({
  role = "superadmin", active, defaultActive = "quotes", onNavigate, collapsed, defaultCollapsed = false, onToggleCollapsed,
  counts = {}, unread = 0, userName = "Adaeze Okafor", userRole = "Managing Director", dark, onThemeChange, onSignOut, height = "100%", className,
}: InternalSidebarProps) {
  const [isCollapsed, setCollapsed] = useControllable(collapsed, defaultCollapsed);
  const [current, setCurrent] = useControllable<NavKey>(active, defaultActive);
  const [innerDark, setInnerDark] = useState(false);
  const isDark = dark ?? innerDark;
  const nav = navFor(role);
  const m = useMotion();
  const tl = isCollapsed ? "Expand sidebar" : "Collapse sidebar";
  return (
    <motion.nav
      aria-label="Main"
      className={cx("mji mji-sidebar", isCollapsed && "mji-sidebar--c", className)}
      style={{ height }}
      initial={false}
      animate={{ width: isCollapsed ? 64 : 248 }}
      transition={m.spring}
    >
      <div className={cx("mji-sh", isCollapsed && "mji-sh--c")}>
        {isCollapsed ? (
          <div className="mji-sh__mark"><Logo variant="mark" size={36} /></div>
        ) : (
          <div className="mji-sh__brand">
            <Wordmark />
            <span className="mji-sh__tool">Quote tool</span>
          </div>
        )}
        <a href="#" className="mji-iconbtn mji-iconbtn--lg mji-sh__bell" aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"} title="Notifications" onClick={(e) => e.preventDefault()}>
          <Icon name="bell" size={20} />
          {unread > 0 ? <span aria-hidden="true" className="mji-sh__badge">{unread > 99 ? "99+" : unread}</span> : null}
        </a>
        <button type="button" className="mji-iconbtn mji-iconbtn--lg" aria-expanded={!isCollapsed} aria-label={tl} title={tl} onClick={() => { setCollapsed(!isCollapsed); onToggleCollapsed?.(!isCollapsed); }}>
          <Icon name={isCollapsed ? "panelOpen" : "panelClose"} size={20} />
        </button>
      </div>
      <div className={cx("mji-nav", isCollapsed && "mji-nav--c")}>
        {nav.groups.map((g) => (
          <div key={g.label || "overview"} role="group" aria-label={g.label || "Overview"} className={cx("mji-nav__group", isCollapsed && "mji-nav__group--c")}>
            {g.label ? <span aria-hidden="true" className={cx("mji-nav__heading", isCollapsed && "mji-sr")}>{g.label}</span> : null}
            {g.keys.map((k) => (
              <NavLink key={k} k={k} active={current === k} count={counts[k]} collapsed={isCollapsed} onNavigate={(x) => { setCurrent(x); onNavigate?.(x); }} />
            ))}
          </div>
        ))}
      </div>
      <SidebarFooter userName={userName} userRole={userRole} collapsed={isCollapsed} dark={isDark} onToggleDark={(v) => { setInnerDark(v); onThemeChange?.(v); }} onSignOut={onSignOut} />
    </motion.nav>
  );
}
