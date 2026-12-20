"use client";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import "./Tabs.css";

export type TabItem = { value: string; label: ReactNode; content: ReactNode };

export type TabsProps = {
  tabs: TabItem[];
  defaultValue?: string;
  /** Controlled value. */
  value?: string;
  onChange?: (value: string) => void;
  /** "underline" (default, black bar) or "pill". */
  variant?: "underline" | "pill";
  className?: string;
};

/** Tabs with roving focus: Left/Right/Home/End move between tabs. */
export function Tabs({ tabs, defaultValue, value, onChange, variant = "underline", className }: TabsProps) {
  const uid = useId();
  const [inner, setInner] = useState(defaultValue ?? tabs[0]?.value ?? "");
  const current = value !== undefined ? value : inner;
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    const t = tabs[i];
    if (!t) return;
    setInner(t.value);
    onChange?.(t.value);
    refs.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const n = tabs.length;
    if (e.key === "ArrowRight") select((i + 1) % n);
    else if (e.key === "ArrowLeft") select((i - 1 + n) % n);
    else if (e.key === "Home") select(0);
    else if (e.key === "End") select(n - 1);
    else return;
    e.preventDefault();
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className={["mjs-tabs", variant === "pill" && "mjs-tabs--pill", className].filter(Boolean).join(" ")}>
      <div role="tablist" className="mjs-tabs__list">
        {tabs.map((t, i) => {
          const active = current === t.value;
          return (
            <button
              key={t.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`${uid}-tab-${t.value}`}
              aria-selected={active}
              aria-controls={`${uid}-panel-${t.value}`}
              tabIndex={active ? 0 : -1}
              className={["mjs-tabs__tab", active && "is-active"].filter(Boolean).join(" ")}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {active ? <motion.span layoutId={`${uid}-ind`} className="mjs-tabs__ind" transition={{ type: "spring", stiffness: 380, damping: 32 }} /> : null}
              <span className="mjs-tabs__label">{t.label}</span>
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
              role="tabpanel"
              id={`${uid}-panel-${t.value}`}
              aria-labelledby={`${uid}-tab-${t.value}`}
              tabIndex={0}
              className="mjs-tabs__panel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.16, ease: "easeInOut" } }}
              exit={{ opacity: 0, transition: { duration: 0.1, ease: "easeInOut" } }}
            >
              {t.content}
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}
