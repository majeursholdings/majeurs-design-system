"use client";
import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cx, useControllable } from "../../lib/cx";
import { useMotion } from "../../lib/motion";
import "../../styles/base.css";
import "./Tabs.css";

export interface TabItem {
  value: string;
  label: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** underline (default) or pill. */
  variant?: "underline" | "pill";
  "aria-label"?: string;
  className?: string;
}

export function Tabs({ tabs, value, defaultValue, onChange, variant = "underline", className, ...aria }: TabsProps) {
  const [current, setCurrent] = useControllable(value, defaultValue ?? tabs[0]?.value ?? "");
  const uid = useId();
  const m = useMotion();
  const list = useRef<HTMLDivElement>(null);
  function select(v: string) {
    setCurrent(v);
    onChange?.(v);
  }
  function onKey(e: KeyboardEvent) {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    const enabled = tabs.filter((t) => !t.disabled);
    const i = enabled.findIndex((t) => t.value === current);
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % enabled.length;
    if (e.key === "ArrowLeft") n = (i - 1 + enabled.length) % enabled.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = enabled.length - 1;
    e.preventDefault();
    select(enabled[n].value);
    list.current?.querySelector<HTMLElement>(`[data-value="${enabled[n].value}"]`)?.focus();
  }
  const active = tabs.find((t) => t.value === current);
  return (
    <div className={cx("mji mji-tabs", variant === "pill" && "mji-tabs--pill", className)}>
      <div ref={list} role="tablist" aria-label={aria["aria-label"]} className="mji-tabs__list" onKeyDown={onKey}>
        {tabs.map((t) => {
          const on = current === t.value;
          return (
            <button
              key={t.value}
              id={`${uid}-t-${t.value}`}
              data-value={t.value}
              role="tab"
              type="button"
              disabled={t.disabled}
              tabIndex={on ? 0 : -1}
              aria-selected={on}
              aria-controls={`${uid}-p-${t.value}`}
              className={cx("mji-tabs__tab", on && "is-active")}
              onClick={() => select(t.value)}
            >
              {on ? <motion.span layoutId={`${uid}-ind`} className="mji-tabs__ind" aria-hidden="true" transition={m.spring} /> : null}
              <span className="mji-tabs__lbl">{t.label}</span>
            </button>
          );
        })}
      </div>
      {active ? (
        <motion.div
          key={active.value}
          id={`${uid}-p-${active.value}`}
          role="tabpanel"
          aria-labelledby={`${uid}-t-${active.value}`}
          tabIndex={0}
          className="mji-tabs__panel"
          initial={m.reduce ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={m.quick}
        >
          {active.content}
        </motion.div>
      ) : null}
    </div>
  );
}
