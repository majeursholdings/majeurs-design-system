"use client";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import "./Calendar.css";

export type CalendarProps = {
  /** Selected date (controlled). */
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date) => void;
  /** Visible month (controlled). Any date inside the month. */
  month?: Date;
  /** Month shown initially. Defaults to the selected date, then today. */
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  /** Earliest selectable day. */
  min?: Date;
  /** Latest selectable day. */
  max?: Date;
  /** First day of the week: 0 = Sunday, 1 = Monday (default). */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
};

const day0 = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const same = (a: Date | null | undefined, b: Date) =>
  !!a && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const key = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

/** Month grid date picker. Compact fixed width, square days, keyboard navigable, month change slides. */
export function Calendar({ value, defaultValue = null, onChange, month, defaultMonth, onMonthChange, min, max, weekStartsOn = 1, className }: CalendarProps) {
  const uid = useId();
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const selected = value !== undefined ? value : inner;
  const [innerMonth, setInnerMonth] = useState(() => {
    const s = defaultMonth ?? selected ?? new Date();
    return new Date(s.getFullYear(), s.getMonth(), 1);
  });
  const viewDate = month ? new Date(month.getFullYear(), month.getMonth(), 1) : innerMonth;
  const [focus, setFocus] = useState<Date>(() => day0(selected ?? defaultMonth ?? new Date()));
  const [dir, setDir] = useState(1);
  const pending = useRef<string | null>(null);
  const today = day0(new Date());
  const lo = min ? day0(min) : null;
  const hi = max ? day0(max) : null;
  const disabled = (d: Date) => (!!lo && d < lo) || (!!hi && d > hi);

  const goMonth = (target: Date) => {
    const m = new Date(target.getFullYear(), target.getMonth(), 1);
    setDir(m > viewDate ? 1 : -1);
    setInnerMonth(m);
    onMonthChange?.(m);
  };
  const shift = (n: number) => goMonth(new Date(viewDate.getFullYear(), viewDate.getMonth() + n, 1));

  const lead = (new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay() - weekStartsOn + 7) % 7;
  const gridStart = addDays(new Date(viewDate.getFullYear(), viewDate.getMonth(), 1), -lead);
  const cells = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));
  const label = viewDate.toLocaleString("en-US", { month: "long", year: "numeric" });
  const dows = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(new Date(2024, 0, 7), (i + weekStartsOn) % 7); // 7 Jan 2024 is a Sunday
    return { short: d.toLocaleDateString("en-US", { weekday: "short" }).slice(0, 2), long: d.toLocaleDateString("en-US", { weekday: "long" }) };
  });

  // roving tabindex target: the focused day if visible and enabled, else the first enabled day of the month
  const inView = (d: Date) => d.getMonth() === viewDate.getMonth() && d.getFullYear() === viewDate.getFullYear();
  const tabDay = inView(focus) && !disabled(focus)
    ? focus
    : cells.find((d) => inView(d) && !disabled(d)) ?? null;

  const pick = (d: Date) => {
    if (disabled(d)) return;
    setInner(d);
    setFocus(d);
    if (!inView(d)) goMonth(d);
    onChange?.(d);
  };

  const moveTo = (d: Date) => {
    if (lo && d < lo) d = lo;
    if (hi && d > hi) d = hi;
    pending.current = key(d);
    setFocus(d);
    if (!inView(d)) goMonth(d);
  };

  const onKey = (e: KeyboardEvent, d: Date) => {
    const col = (d.getDay() - weekStartsOn + 7) % 7;
    switch (e.key) {
      case "ArrowLeft": moveTo(addDays(d, -1)); break;
      case "ArrowRight": moveTo(addDays(d, 1)); break;
      case "ArrowUp": moveTo(addDays(d, -7)); break;
      case "ArrowDown": moveTo(addDays(d, 7)); break;
      case "Home": moveTo(addDays(d, -col)); break;
      case "End": moveTo(addDays(d, 6 - col)); break;
      case "PageUp": moveTo(new Date(d.getFullYear(), d.getMonth() - 1, Math.min(d.getDate(), new Date(d.getFullYear(), d.getMonth(), 0).getDate()))); break;
      case "PageDown": moveTo(new Date(d.getFullYear(), d.getMonth() + 1, Math.min(d.getDate(), new Date(d.getFullYear(), d.getMonth() + 2, 0).getDate()))); break;
      default: return;
    }
    e.preventDefault();
  };

  const prevOff = !!lo && new Date(viewDate.getFullYear(), viewDate.getMonth(), 0) < lo;
  const nextOff = !!hi && new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1) > hi;
  const ChevL = <path d="m15 18-6-6 6-6" />;
  const ChevR = <path d="m9 18 6-6-6-6" />;
  const icon = (p: React.ReactNode) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p}</svg>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className={["mjs-cal", className].filter(Boolean).join(" ")}>
        <div className="mjs-cal__head">
          <button type="button" className="mjs-cal__nav" aria-label="Previous month" disabled={prevOff} onClick={() => shift(-1)}>
            {icon(ChevL)}
          </button>
          <span id={`${uid}-title`} className="mjs-cal__title" aria-live="polite">{label}</span>
          <button type="button" className="mjs-cal__nav" aria-label="Next month" disabled={nextOff} onClick={() => shift(1)}>
            {icon(ChevR)}
          </button>
        </div>
        <div role="grid" aria-labelledby={`${uid}-title`} className="mjs-cal__grid">
          <div role="row" className="mjs-cal__row">
            {dows.map((w) => (
              <span key={w.long} role="columnheader" aria-label={w.long} className="mjs-cal__dow">
                {w.short}
              </span>
            ))}
          </div>
          <div className="mjs-cal__viewport">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.div
                key={`${viewDate.getFullYear()}-${viewDate.getMonth()}`}
                className="mjs-cal__weeks"
                custom={dir}
                variants={{
                  enter: (d: number) => ({ x: d * 28, opacity: 0 }),
                  center: { x: 0, opacity: 1, transition: { duration: 0.18, ease: "easeInOut" } },
                  exit: (d: number) => ({ x: d * -28, opacity: 0, transition: { duration: 0.12, ease: "easeInOut" } }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
              >
                {Array.from({ length: 6 }, (_, w) => (
                  <div role="row" className="mjs-cal__row" key={w}>
                    {cells.slice(w * 7, w * 7 + 7).map((d) => {
                      const sel = same(selected, d);
                      const out = !inView(d);
                      const k = key(d);
                      const dis = disabled(d);
                      return (
                        <div role="gridcell" key={k} className="mjs-cal__cell">
                          <button
                            type="button"
                            ref={(el) => {
                              if (el && pending.current === k) {
                                pending.current = null;
                                el.focus();
                              }
                            }}
                            data-date={k}
                            tabIndex={tabDay && same(tabDay, d) ? 0 : -1}
                            disabled={dis}
                            aria-pressed={sel}
                            aria-current={same(today, d) ? "date" : undefined}
                            aria-label={d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                            className={["mjs-cal__day", sel && "is-sel", same(today, d) && "is-today", out && "is-out"].filter(Boolean).join(" ")}
                            onClick={() => pick(d)}
                            onKeyDown={(e) => onKey(e, d)}
                            onFocus={() => setFocus(d)}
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
      </div>
    </MotionConfig>
  );
}
