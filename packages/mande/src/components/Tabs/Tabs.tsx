"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { useMotionPrefs } from "../../lib/motion";
import "../../styles/base.css";
import "./Tabs.css";

export type TabItem = { value: string; label: ReactNode; content: ReactNode };

export type TabsProps = {
  tabs: TabItem[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  /** underline (default) or pill. */
  variant?: "underline" | "pill";
  className?: string;
};

/** Tabs with arrow-key navigation. Underlined by default, or pill tabs; the active indicator slides between tabs and panels cross-fade. The active accent is the secondary red. */
export function Tabs({ tabs, defaultValue, value, onValueChange, variant = "underline", className }: TabsProps) {
  const base = useId();
  const [inner, setInner] = useState(defaultValue ?? tabs[0]?.value);
  const current = value !== undefined ? value : inner;
  const { reduce, spring, fast } = useMotionPrefs();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  function pick(v: string) {
    setInner(v);
    onValueChange?.(v);
  }
  function onKey(e: KeyboardEvent, i: number) {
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
    <div className={cx("mjm-tabs", variant === "pill" && "mjm-tabs--pill", className)}>
      <div role="tablist" className="mjm-tabs__list">
        {tabs.map((t, i) => {
          const on = t.value === current;
          return (
            <button
              key={t.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`${base}-t-${t.value}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={on ? `${base}-p-${t.value}` : undefined}
              tabIndex={on ? 0 : -1}
              className={cx("mjm-tabs__tab", on && "is-active")}
              onClick={() => pick(t.value)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {on ? <motion.span layoutId={`${base}-ind`} className="mjm-tabs__ind" transition={spring} /> : null}
              <span className="mjm-tabs__lab">{t.label}</span>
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
              className="mjm-tabs__panel"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={fast}
            >
              {t.content}
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
}
