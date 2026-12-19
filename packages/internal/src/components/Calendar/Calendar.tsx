"use client";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx, useControllable } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import { useMotion } from "../../lib/motion";
import "../../styles/base.css";
import "./Calendar.css";

const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const p2 = (n: number) => (n < 10 ? "0" : "") + n;
const key = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const mkey = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}`;
const day0 = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const dim = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
const addMonths = (d: Date, n: number) => {
  const t = new Date(d.getFullYear(), d.getMonth() + n, 1);
  return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), dim(t.getFullYear(), t.getMonth())));
};
const same = (a: Date | null | undefined, b: Date | null | undefined) => !!a && !!b && key(a) === key(b);

export interface CalendarProps {
  /** Selected date (controlled). */
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date) => void;
  /** Visible month (controlled): any date inside it. */
  month?: Date;
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  /** Earliest / latest selectable date. */
  min?: Date;
  max?: Date;
  /** 0 = Sunday ... 6 = Saturday. Default 1 (Monday). */
  weekStartsOn?: number;
  className?: string;
}

/** Compact month calendar (19rem). Arrow keys move the day, PageUp/PageDown change month, Home/End jump to the week's ends; months slide in the direction of travel. */
export function Calendar({ value, defaultValue = null, onChange, month, defaultMonth, onMonthChange, min, max, weekStartsOn = 1, className }: CalendarProps) {
  const [sel, setSel] = useControllable<Date | null>(value, defaultValue);
  const [view, setView] = useControllable<Date>(month, defaultMonth ?? sel ?? new Date());
  const [focus, setFocus] = useState<Date | null>(null);
  const [dir, setDir] = useState(1);
  const m = useMotion();
  const root = useRef<HTMLDivElement>(null);
  const wantFocus = useRef(false);
  const uid = useId();
  const today = day0(new Date());
  const lo = min ? day0(min) : null;
  const hi = max ? day0(max) : null;
  const ws = ((weekStartsOn % 7) + 7) % 7;
  const vm = new Date(view.getFullYear(), view.getMonth(), 1);
  const vk = mkey(vm);
  const blocked = (d: Date) => (!!lo && d < lo) || (!!hi && d > hi);
  const clamp = (d: Date) => (lo && d < lo ? lo : hi && d > hi ? hi : d);

  function show(next: Date) {
    const nm = new Date(next.getFullYear(), next.getMonth(), 1);
    if (mkey(nm) === vk) return;
    setDir(nm > vm ? 1 : -1);
    setView(nm);
    onMonthChange?.(nm);
  }
  function go(n: number) {
    const target = addMonths(vm, n);
    show(target);
    setFocus(null);
  }
  function pick(d: Date) {
    if (blocked(d)) return;
    setSel(d);
    setFocus(d);
    show(d);
    onChange?.(d);
  }
  function onKeyDown(e: KeyboardEvent) {
    const cur = rover;
    const wd = (cur.getDay() - ws + 7) % 7;
    const moves: Record<string, Date> = {
      ArrowLeft: addDays(cur, -1),
      ArrowRight: addDays(cur, 1),
      ArrowUp: addDays(cur, -7),
      ArrowDown: addDays(cur, 7),
      PageUp: addMonths(cur, e.shiftKey ? -12 : -1),
      PageDown: addMonths(cur, e.shiftKey ? 12 : 1),
      Home: addDays(cur, -wd),
      End: addDays(cur, 6 - wd),
    };
    const next = moves[e.key];
    if (!next) return;
    e.preventDefault();
    const t = clamp(next);
    wantFocus.current = true;
    setFocus(t);
    show(t);
  }

  // The one day that is in the tab order: keyboard focus, else selected, else today, else the 1st.
  const inView = (d: Date | null | undefined): d is Date => !!d && mkey(d) === vk;
  const rover = inView(focus) ? focus : inView(sel) ? sel : inView(today) ? today : vm;

  useEffect(() => {
    if (!wantFocus.current) return;
    wantFocus.current = false;
    root.current?.querySelector<HTMLElement>(`[data-month="${vk}"] [data-date="${key(rover)}"]`)?.focus();
  });

  const lead = (vm.getDay() - ws + 7) % 7;
  const start = addDays(vm, -lead);
  const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, i) => addDays(start, w * 7 + i)));
  const title = vm.toLocaleString("en-US", { month: "long", year: "numeric" });
  const headDays = Array.from({ length: 7 }, (_, i) => DOW[(ws + i) % 7]);
  const prevOff = !!lo && addDays(vm, -1) < lo;
  const nextOff = !!hi && new Date(vm.getFullYear(), vm.getMonth() + 1, 1) > hi;
  const slide = m.reduce ? 0 : 28;

  return (
    <div ref={root} className={cx("mji mji-cal", className)} role="group" aria-label="Calendar">
      <div className="mji-cal__bar">
        <button type="button" className="mji-iconbtn mji-iconbtn--md" aria-label="Previous month" disabled={prevOff} onClick={() => go(-1)}>
          <Icon name="chevL" size={16} />
        </button>
        <div className="mji-cal__title" aria-live="polite" id={`${uid}-t`}>
          {title}
        </div>
        <button type="button" className="mji-iconbtn mji-iconbtn--md" aria-label="Next month" disabled={nextOff} onClick={() => go(1)}>
          <Icon name="chevR" size={16} />
        </button>
      </div>
      <div role="grid" aria-labelledby={`${uid}-t`} className="mji-cal__grid" onKeyDown={onKeyDown}>
        <div role="row" className="mji-cal__row">
          {headDays.map((w) => (
            <span key={w} role="columnheader" className="mji-cal__dow">
              {w}
            </span>
          ))}
        </div>
        <div className="mji-cal__months">
          <AnimatePresence initial={false} mode="popLayout" custom={dir}>
            <motion.div
              key={vk}
              data-month={vk}
              className="mji-cal__weeks"
              custom={dir}
              variants={{
                enter: (d: number) => ({ x: d * slide, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (d: number) => ({ x: d * -slide, opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={m.quick}
            >
              {weeks.map((wk, wi) => (
                <div key={wi} role="row" className="mji-cal__row">
                  {wk.map((d) => {
                    const out = d.getMonth() !== vm.getMonth();
                    const off = blocked(d);
                    const isSel = same(d, sel);
                    return (
                      <div key={key(d)} role="gridcell" className="mji-cal__cell">
                        <button
                          type="button"
                          data-date={key(d)}
                          tabIndex={same(d, rover) ? 0 : -1}
                          aria-pressed={isSel}
                          aria-disabled={off || undefined}
                          aria-current={same(d, today) ? "date" : undefined}
                          aria-label={d.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                          className={cx("mji-cal__day", out && "is-out", same(d, today) && "is-today", isSel && "is-sel", off && "is-off")}
                          onClick={() => pick(d)}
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
  );
}
