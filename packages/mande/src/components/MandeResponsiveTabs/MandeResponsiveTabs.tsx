"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { useMotionPrefs } from "../../lib/motion";
import "../../styles/base.css";
import "./MandeResponsiveTabs.css";

export type MandeTab = { value: string; label: string; panel: ReactNode };

export type MandeResponsiveTabsProps = {
  tabs: MandeTab[];
  /** Accessible name for the tab list and the mobile dropdown. */
  label: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** underline (default) or segmented. */
  variant?: "underline" | "segmented";
  /** Force the dropdown layout at any width. */
  forceMobile?: boolean;
  className?: string;
};

/** Page sections as a row of tabs on wide screens and a dropdown below 768px. */
export function MandeResponsiveTabs({ tabs, label, value, defaultValue, onValueChange, variant = "underline", forceMobile, className }: MandeResponsiveTabsProps) {
  const base = useId();
  const [inner, setInner] = useState(defaultValue ?? tabs[0]?.value);
  const current = value !== undefined ? value : inner;
  const { reduce, spring, fast } = useMotionPrefs();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  function pick(v: string) {
    setInner(v);
    onValueChange?.(v);
  }
  function onKey(e: KeyboardEvent) {
    const i = tabs.findIndex((t) => t.value === current);
    let n = -1;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") n = (i + tabs.length - 1) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    if (n > -1) {
      e.preventDefault();
      pick(tabs[n].value);
      refs.current[n]?.focus();
    }
  }

  return (
    <div className={cx("mjm mjm-rtabs", forceMobile && "mjm-rtabs--mobile", className)}>
      <div className="mjm-rtabs__select">
        <select aria-label={label} value={current} className={cx("mjm-rtabs__sel", `mjm-rtabs__sel--${variant}`)} onChange={(e) => pick(e.target.value)}>
          {tabs.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
      <div role="tablist" aria-label={label} className={cx("mjm-rtabs__list", `mjm-rtabs__list--${variant}`)}>
        {tabs.map((t, i) => {
          const on = t.value === current;
          return (
            <button
              key={t.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`${base}-t-${t.value}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={on ? `${base}-p-${t.value}` : undefined}
              tabIndex={on ? 0 : -1}
              data-active={on ? "" : undefined}
              onClick={() => pick(t.value)}
              onKeyDown={onKey}
              className={cx("mjm-rtabs__tab", `mjm-rtabs__tab--${variant}`)}
            >
              {on ? <motion.span layoutId={`${base}-ind`} className={cx("mjm-rtabs__ind", `mjm-rtabs__ind--${variant}`)} transition={spring} /> : null}
              <span className="mjm-rtabs__lab">{t.label}</span>
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {tabs
          .filter((t) => t.value === current)
          .map((t) => (
            <motion.div
              key={t.value}
              id={`${base}-p-${t.value}`}
              role="tabpanel"
              aria-labelledby={`${base}-t-${t.value}`}
              className="mjm-rtabs__panel"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={fast}
            >
              {t.panel}
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
}
