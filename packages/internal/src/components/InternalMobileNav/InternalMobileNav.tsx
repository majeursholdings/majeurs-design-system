"use client";
import { useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx, useControllable } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import { useModal } from "../../lib/useModal";
import { useMotion } from "../../lib/motion";
import { NAV, NavLink, SidebarFooter, Wordmark, navFor, type InternalRole, type NavKey } from "../InternalSidebar/shell";
import "../../styles/base.css";
import "../InternalSidebar/InternalSidebar.css";
import "./InternalMobileNav.css";

export interface InternalMobileNavProps {
  role?: InternalRole;
  active?: NavKey;
  defaultActive?: NavKey;
  onNavigate?: (key: NavKey) => void;
  counts?: Partial<Record<NavKey, number>>;
  unread?: number;
  userName?: string;
  userRole?: string;
  dark?: boolean;
  onThemeChange?: (dark: boolean) => void;
  onSignOut?: () => void;
  /** Page content shown between the header and the tab bar. */
  children?: ReactNode;
  height?: number | string;
  className?: string;
}

/** Phone layout: header with bell, four role tabs and a "More" bottom sheet holding the rest of the navigation. */
export function InternalMobileNav({
  role = "superadmin", active, defaultActive = "quotes", onNavigate, counts = {}, unread = 0, userName = "Adaeze Okafor", userRole = "Managing Director",
  dark, onThemeChange, onSignOut, children, height = 600, className,
}: InternalMobileNavProps) {
  const [current, setCurrent] = useControllable<NavKey>(active, defaultActive);
  const [more, setMore] = useState(false);
  const [innerDark, setInnerDark] = useState(false);
  const isDark = dark ?? innerDark;
  const sheetRef = useRef<HTMLElement>(null);
  const m = useMotion();
  const titleId = useId();
  useModal(more, sheetRef, () => setMore(false));
  const nav = navFor(role);
  const sheet = nav.groups.map((g) => ({ label: g.label, keys: g.keys.filter((k) => !nav.tabs.includes(k)) })).filter((g) => g.keys.length);
  const moreCurrent = !nav.tabs.includes(current);
  function go(k: NavKey) {
    setCurrent(k);
    setMore(false);
    onNavigate?.(k);
  }
  return (
    <div className={cx("mji mji-phone", className)} style={{ height }}>
      <header className="mji-mh">
        <Wordmark />
        <span style={{ flex: 1 }} />
        <a href="#" aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"} className="mji-iconbtn mji-iconbtn--xl" onClick={(e) => e.preventDefault()}>
          <Icon name="bell" size={20} />
          {unread > 0 ? <span aria-hidden="true" className="mji-mh__badge">{unread}</span> : null}
        </a>
      </header>
      <div className="mji-phone__main">{children}</div>
      <nav aria-label="Main" className="mji-mtabs">
        {nav.tabs.map((k) => {
          const n = counts[k] ?? 0;
          return (
            <a key={k} href="#" aria-current={current === k ? "page" : undefined} className="mji-mtab" onClick={(e) => { e.preventDefault(); go(k); }}>
              <Icon name={NAV[k][2]} size={20} />
              <span>{NAV[k][1]}</span>
              {n > 0 ? <span aria-label={`${n} waiting`} className="mji-mtab__count">{n}</span> : null}
            </a>
          );
        })}
        <button type="button" className="mji-mtab" aria-current={moreCurrent ? "page" : undefined} aria-expanded={more} aria-haspopup="dialog" onClick={() => setMore(true)}>
          <Icon name="menu" size={20} />
          <span>More</span>
        </button>
      </nav>
      <AnimatePresence>
        {more ? (
        <div key="more" className="mji-phone__layer">
          <motion.div className="mji-phone__scrim" onClick={() => setMore(false)} initial={m.reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={m.fade} />
          <motion.section
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className="mji-msheet"
            initial={m.reduce ? false : { y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%", transition: m.out }}
            transition={m.spring}
          >
            <div className="mji-msheet__head">
              <h2 id={titleId} className="mji-msheet__title">Menu</h2>
              <button type="button" data-autofocus aria-label="Close menu" title="Close" className="mji-iconbtn mji-iconbtn--xl" onClick={() => setMore(false)}>
                <Icon name="x" size={20} />
              </button>
            </div>
            <div className="mji-msheet__body">
              {sheet.map((g) => (
                <div key={g.label || "overview"} role="group" aria-label={g.label || "Overview"} className="mji-nav__group">
                  {g.label ? <span aria-hidden="true" className="mji-nav__heading mji-nav__heading--sm">{g.label}</span> : null}
                  {g.keys.map((k) => <NavLink key={k} k={k} large active={current === k} count={counts[k]} onNavigate={go} />)}
                </div>
              ))}
              <SidebarFooter userName={userName} userRole={userRole} dark={isDark} onToggleDark={(v) => { setInnerDark(v); onThemeChange?.(v); }} onSignOut={onSignOut} />
            </div>
          </motion.section>
        </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
