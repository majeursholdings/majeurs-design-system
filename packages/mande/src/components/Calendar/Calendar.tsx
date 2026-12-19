"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { MjmIcon } from "../../lib/icons";
import { useMotionPrefs } from "../../lib/motion";
import "../../styles/base.css";
import "./Calendar.css";

export type CalendarProps = {
  /** Selected date (controlled). */
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date) => void;
  /** Month shown (controlled; any date inside the month). */
  month?: Date;
  /** Month shown first. Default: the selected date, else today. */
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  /** Earliest selectable day. */
  min?: Date;
  /** Latest selectable day. */
  max?: Date;
  /** 0 = Sunday … 6 = Saturday. Default 1 (Monday). */
  weekStartsOn?: number;
  className?: string;
};

const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const day0 = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const add = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const same = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const key = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const monthStart = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);

/** Compact month calendar (about 19rem wide, weeks start on Monday by default) with previous/next buttons, keyboard navigation and a sliding month change. */
export function Calendar({ value, defaultValue = null, onChange, month, defaultMonth, onMonthChange, min, max, weekStartsOn = 1, className }: CalendarProps) {
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const sel = value !== undefined ? value : inner;
  const [innerMonth, setInnerMonth] = useState(() => monthStart(defaultMonth ?? sel ?? new Date()));
  const view = month ? monthStart(month) : innerMonth;
  const [dir, setDir] = useState(1);
  const [focus, setFocus] = useState<Date | null>(null);
  const [focusNow, setFocusNow] = useState(false);
  const root = useRef<HTMLDivElement | null>(null);
  const { reduce, fast } = useMotionPrefs();

  const lo = min ? day0(min) : null;
  const hi = max ? day0(max) : null;
  const off = (d: Date) => (!!lo && d < lo) || (!!hi && d > hi);
  const today = day0(new Date());

  function go(d: Date, direction: number) {
    const m = monthStart(d);
    setDir(direction);
    setInnerMonth(m);
    onMonthChange?.(m);
  }
  const shift = (n: number) => go(new Date(view.getFullYear(), view.getMonth() + n, 1), n);
  function pick(d: Date) {
    if (off(d)) return;
    setInner(d);
    onChange?.(d);
    if (d.getMonth() !== view.getMonth() || d.getFullYear() !== view.getFullYear()) go(d, d > view ? 1 : -1);
  }

  // the day that holds the tab stop
  const anchor = focus && focus.getMonth() === view.getMonth() && focus.getFullYear() === view.getFullYear()
    ? focus
    : sel && sel.getMonth() === view.getMonth() && sel.getFullYear() === view.getFullYear()
      ? sel
      : today.getMonth() === view.getMonth() && today.getFullYear() === view.getFullYear()
        ? today
        : view;

  useEffect(() => {
    if (!focusNow || !focus) return;
    const nodes = root.current?.querySelectorAll<HTMLElement>(`[data-date="${key(focus)}"]`);
    const el = nodes?.length ? nodes[nodes.length - 1] : null;
    if (el) {
      el.focus();
      setFocusNow(false);
    }
  });

  function onKey(e: KeyboardEvent, d: Date) {
    let n: Date | null = null;
    const dow = (d.getDay() - weekStartsOn + 7) % 7;
    switch (e.key) {
      case "ArrowLeft": n = add(d, -1); break;
      case "ArrowRight": n = add(d, 1); break;
      case "ArrowUp": n = add(d, -7); break;
      case "ArrowDown": n = add(d, 7); break;
      case "Home": n = add(d, -dow); break;
      case "End": n = add(d, 6 - dow); break;
      case "PageUp": n = new Date(d.getFullYear(), d.getMonth() - 1, Math.min(d.getDate(), new Date(d.getFullYear(), d.getMonth(), 0).getDate())); break;
      case "PageDown": n = new Date(d.getFullYear(), d.getMonth() + 1, Math.min(d.getDate(), new Date(d.getFullYear(), d.getMonth() + 2, 0).getDate())); break;
      default: return;
    }
    e.preventDefault();
    if (lo && n < lo) n = lo;
    if (hi && n > hi) n = hi;
    if (n.getMonth() !== view.getMonth() || n.getFullYear() !== view.getFullYear()) go(n, n > view ? 1 : -1);
    setFocus(n);
    setFocusNow(true);
  }

  // six whole weeks, so the box keeps its height from month to month
  const lead = (view.getDay() - weekStartsOn + 7) % 7;
  const first = add(view, -lead);
  const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, i) => add(first, w * 7 + i)));
  const label = view.toLocaleString("en", { month: "long", year: "numeric" });
  const prevDisabled = !!lo && add(view, -1) < monthStart(lo);
  const nextDisabled = !!hi && new Date(view.getFullYear(), view.getMonth() + 1, 1) > hi;

  return (
    <div ref={root} className={cx("mjm-cal", className)}>
      <div className="mjm-cal__head">
        <button type="button" aria-label="Previous month" disabled={prevDisabled} onClick={() => shift(-1)}>
          <MjmIcon name="left" size={16} />
        </button>
        <span className="mjm-cal__title" aria-live="polite">{label}</span>
        <button type="button" aria-label="Next month" disabled={nextDisabled} onClick={() => shift(1)}>
          <MjmIcon name="right" size={16} />
        </button>
      </div>
      <div className="mjm-cal__dows" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className="mjm-cal__dow">{DOW[(weekStartsOn + i) % 7]}</span>
        ))}
      </div>
      <div className="mjm-cal__viewport">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={key(view)}
            role="grid"
            aria-label={label}
            className="mjm-cal__grid"
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: reduce ? 0 : d * 40, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: reduce ? 0 : d * -40, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ ...fast, duration: reduce ? 0 : 0.2 }}
          >
            {weeks.map((wk, w) => (
              <div key={w} role="row" className="mjm-cal__row">
                {wk.map((d) => {
                  const inMonth = d.getMonth() === view.getMonth();
                  const on = !!sel && same(sel, d);
                  const disabled = off(d);
                  return (
                    <div key={key(d)} role="gridcell" className="mjm-cal__cell">
                      <button
                        type="button"
                        data-date={key(d)}
                        aria-pressed={on}
                        aria-current={same(d, today) ? "date" : undefined}
                        aria-label={d.toLocaleDateString("en", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                        disabled={disabled}
                        tabIndex={inMonth && same(d, anchor) ? 0 : -1}
                        className={cx("mjm-cal__day", !inMonth && "is-out", on && "is-sel", same(d, today) && "is-today")}
                        onClick={() => pick(d)}
                        onFocus={() => inMonth && setFocus(d)}
                        onKeyDown={(e) => onKey(e, d)}
                      >
                        {d.getDate()}
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
