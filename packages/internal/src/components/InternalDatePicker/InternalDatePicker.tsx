"use client";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cx, useControllable } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import "../../styles/base.css";
import "./InternalDatePicker.css";

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONFULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYFULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const WK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const p2 = (n: number) => (n < 10 ? "0" : "") + n;
const ymd = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const parseYmd = (s: string) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
const parseDM = (s: string) => { const m = /^(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(2000, +m[1] - 1, +m[2]) : null; };
const dim = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => { const t = new Date(d.getFullYear(), d.getMonth() + n, 1); return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), dim(t.getFullYear(), t.getMonth()))); };
const same = (a: Date | null, b: Date | null) => !!a && !!b && ymd(a) === ymd(b);
function formatPicked(v: string, mode: string) {
  if (!v) return "";
  if (mode === "day-month") { const a = parseDM(v); return a ? `${a.getDate()} ${MONFULL[a.getMonth()]}` : v; }
  const d = parseYmd(v); return d ? `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}` : v;
}

type View = "days" | "months" | "years";

export interface InternalDatePickerProps {
  /** "date" stores YYYY-MM-DD; "day-month" stores MM-DD (no year, e.g. birthdays). */
  mode?: "date" | "day-month";
  /** YYYY-MM-DD (date) or MM-DD (day-month). Empty string for none. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  label?: ReactNode;
  hint?: string;
  placeholder?: string;
  /** YYYY-MM-DD bounds (date mode). */
  min?: string;
  max?: string;
  isDateDisabled?: (date: Date) => boolean;
  clearable?: boolean;
  compact?: boolean;
  invalid?: boolean;
  disabled?: boolean;
  defaultOpen?: boolean;
  id?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
  className?: string;
  fieldClassName?: string;
}

export function InternalDatePicker(p: InternalDatePickerProps) {
  const mode = p.mode ?? "date";
  const dm = mode === "day-month";
  const Y = 2000, PAGE = 12;
  const [value, setValueState] = useControllable(p.value, p.defaultValue ?? "");
  const [open, setOpen] = useState(!!p.defaultOpen);
  const td = new Date();
  const today = new Date(td.getFullYear(), td.getMonth(), td.getDate());
  const picked = value ? (dm ? parseDM(value) : parseYmd(value)) : null;
  const [cursor, setCursor] = useState<Date>(today);
  const [view, setView] = useState<View>("days");
  const focusCur = useRef(false);
  const trig = useRef<HTMLButtonElement>(null);
  const uid = useId();
  const minS = p.min ?? "", maxS = p.max ?? "";

  const blocked = (d: Date) => { if (dm) return false; const s = ymd(d); return (!!minS && s < minS) || (!!maxS && s > maxS) || (p.isDateDisabled ? !!p.isDateDisabled(d) : false); };
  function outOfRange(start: Date, unit: "month" | "year") {
    if (dm) return false;
    const end = unit === "month" ? new Date(start.getFullYear(), start.getMonth() + 1, 0) : new Date(start.getFullYear(), 11, 31);
    const beg = unit === "month" ? new Date(start.getFullYear(), start.getMonth(), 1) : new Date(start.getFullYear(), 0, 1);
    return (!!minS && ymd(end) < minS) || (!!maxS && ymd(beg) > maxS);
  }
  function clamp(d: Date) { if (dm) return new Date(Y, d.getMonth(), d.getDate()); const s = ymd(d); if (minS && s < minS) return parseYmd(minS)!; if (maxS && s > maxS) return parseYmd(maxS)!; return d; }
  function show(next: View, at?: Date) { focusCur.current = true; setCursor(at ?? cursor); setView(next); }
  function openPanel() { setCursor(clamp(picked ?? today)); setView("days"); focusCur.current = true; setOpen(true); }
  function close(refocus?: boolean) { setOpen(false); if (refocus) trig.current?.focus(); }
  function setVal(v: string) { setValueState(v); p.onChange?.(v); }
  function pick(d: Date) { if (blocked(d)) return; setVal(dm ? `${p2(d.getMonth() + 1)}-${p2(d.getDate())}` : ymd(d)); close(true); }
  function inMonth(d: Date, m: number, y?: number) { const yy = y ?? d.getFullYear(); return new Date(yy, m, Math.min(d.getDate(), dim(yy, m))); }
  function move(d: Date) { show(view, dm ? new Date(Y, d.getMonth(), d.getDate()) : d); }
  const yearStart = Math.floor(cursor.getFullYear() / PAGE) * PAGE;

  function onGridKey(e: KeyboardEvent) {
    const k = e.key, across = view === "days" ? 7 : 3;
    let n: (() => Date) | undefined;
    if (view === "days") {
      n = ({
        ArrowLeft: () => addDays(cursor, -1), ArrowRight: () => addDays(cursor, 1), ArrowUp: () => addDays(cursor, -7), ArrowDown: () => addDays(cursor, 7),
        PageUp: () => addMonths(cursor, e.shiftKey ? -12 : -1), PageDown: () => addMonths(cursor, e.shiftKey ? 12 : 1),
        Home: () => new Date(cursor.getFullYear(), cursor.getMonth(), 1), End: () => new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0),
      } as Record<string, () => Date>)[k];
    } else if (view === "months") {
      n = ({
        ArrowLeft: () => inMonth(cursor, cursor.getMonth() - 1), ArrowRight: () => inMonth(cursor, cursor.getMonth() + 1),
        ArrowUp: () => inMonth(cursor, cursor.getMonth() - across), ArrowDown: () => inMonth(cursor, cursor.getMonth() + across),
      } as Record<string, () => Date>)[k];
    } else {
      n = ({
        ArrowLeft: () => inMonth(cursor, cursor.getMonth(), cursor.getFullYear() - 1), ArrowRight: () => inMonth(cursor, cursor.getMonth(), cursor.getFullYear() + 1),
        ArrowUp: () => inMonth(cursor, cursor.getMonth(), cursor.getFullYear() - across), ArrowDown: () => inMonth(cursor, cursor.getMonth(), cursor.getFullYear() + across),
      } as Record<string, () => Date>)[k];
    }
    if (!n) return;
    e.preventDefault();
    move(n());
  }
  const focusIf = (isCur: boolean) => isCur ? (el: HTMLButtonElement | null) => { if (el && focusCur.current) { focusCur.current = false; el.focus(); } } : undefined;

  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const lead = dm ? 0 : (first.getDay() + 6) % 7;
  const nd = dim(cursor.getFullYear(), cursor.getMonth());
  const shown = value ? formatPicked(value, mode) : "";
  function stepBy(dir: number) { if (view === "days") return move(addMonths(cursor, dir)); if (view === "months") return move(inMonth(cursor, cursor.getMonth(), cursor.getFullYear() + dir)); return move(inMonth(cursor, cursor.getMonth(), cursor.getFullYear() + dir * PAGE)); }
  const stepLabel = (dir: number) => (dir < 0 ? "Previous " : "Next ") + (view === "days" ? "month" : view === "months" ? "year" : PAGE + " years");
  function stepDisabled(dir: number) {
    if (dm) return false;
    if (view === "days") return outOfRange(new Date(cursor.getFullYear(), cursor.getMonth() + dir, 1), "month");
    if (view === "months") return outOfRange(new Date(cursor.getFullYear() + dir, 0, 1), "year");
    return outOfRange(new Date(yearStart + (dir < 0 ? -1 : PAGE), 0, 1), "year");
  }
  function navBtn(dir: number) {
    if (dm && view === "months") return <span aria-hidden="true" className="mji-dp__spacer" />;
    return (
      <button type="button" aria-label={stepLabel(dir)} disabled={stepDisabled(dir)} className="mji-dp__nav" onClick={() => stepBy(dir)}>
        <Icon name={dir < 0 ? "chevL" : "chevR"} size={16} />
      </button>
    );
  }
  function caption(label: string, target: View, a11y: string) {
    return (
      <button type="button" aria-label={a11y} aria-expanded={view === target} className={cx("mji-dp__cap", view === target && "is-on")} onClick={() => show(view === target ? "days" : target)}>
        {label}
        <Icon name="chevD" size={14} />
      </button>
    );
  }
  const cell = (cur: boolean, isPicked: boolean, off: boolean) => cx("mji-dp__cell", cur && !isPicked && "is-today", isPicked && "is-picked", off && "is-off");
  const pm = picked ? picked.getMonth() : -1;
  const py = picked ? picked.getFullYear() : -1;
  const fid = p.id ?? `${uid}-f`;
  const panelId = `${uid}-panel`;

  const trigger = (
    <button
      ref={trig}
      type="button"
      id={p.label ? fid : p.id}
      disabled={p.disabled}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls={open ? panelId : undefined}
      aria-describedby={p["aria-describedby"]}
      aria-label={p["aria-label"]}
      className={cx("mji-control mji-dp__trigger", p.compact && "mji-dp__trigger--compact", p.invalid && "is-invalid", p.className)}
      onClick={() => (open ? close() : openPanel())}
    >
      <span className={cx("mji-dp__val", !shown && "is-ph")}>{shown || p.placeholder || (dm ? "Day and month" : "Pick a date")}</span>
      <Icon name="cal" size={16} />
    </button>
  );

  const panel = open ? (
    <div id={panelId} role="dialog" aria-label={dm ? "Pick a day and month" : "Pick a date"} className="mji-dp__panel">
      <div className="mji-dp__bar">
        {navBtn(-1)}
        <div aria-live="polite" className="mji-dp__caps">
          {view === "years" ? (
            <button type="button" aria-label="Back to the months" className="mji-dp__cap" onClick={() => show("months")}>
              {yearStart} {"\u2013"} {yearStart + PAGE - 1}
            </button>
          ) : (
            <>
              {view === "days" ? <span>{caption(MONFULL[cursor.getMonth()], "months", `${MONFULL[cursor.getMonth()]}, change the month`)}</span> : null}
              {!dm ? <span>{caption(String(cursor.getFullYear()), "years", `${cursor.getFullYear()}, change the year`)}</span> : null}
              {dm && view === "months" ? <strong className="mji-dp__pm">Pick a month</strong> : null}
            </>
          )}
        </div>
        {navBtn(1)}
      </div>
      {view === "days" ? (
        <div role="grid" onKeyDown={onGridKey} className="mji-dp__days">
          {!dm ? WK.map((w) => <span key={w} role="columnheader" className="mji-dp__wk">{w}</span>) : null}
          {Array.from({ length: lead }, (_, i) => <span key={"l" + i} aria-hidden="true" />)}
          {Array.from({ length: nd }, (_, i) => {
            const d = new Date(cursor.getFullYear(), cursor.getMonth(), i + 1);
            const isC = same(d, cursor), off = blocked(d), isP = same(d, picked);
            return (
              <button
                key={i}
                type="button"
                role="gridcell"
                tabIndex={isC ? 0 : -1}
                ref={focusIf(isC)}
                aria-selected={isP}
                aria-disabled={off || undefined}
                aria-label={dm ? `${d.getDate()} ${MONFULL[d.getMonth()]}` : `${DAYFULL[d.getDay()]} ${d.getDate()} ${MONFULL[d.getMonth()]} ${d.getFullYear()}`}
                onClick={() => pick(d)}
                className={cx(cell(!dm && same(d, today), isP, off), "mji-dp__day", off && "is-strike")}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      ) : null}
      {view === "months" ? (
        <div role="grid" onKeyDown={onGridKey} className="mji-dp__grid">
          {Array.from({ length: 12 }, (_, m) => {
            const at = inMonth(cursor, m), isC = m === cursor.getMonth();
            const off = outOfRange(new Date(at.getFullYear(), m, 1), "month");
            const isP = pm === m && (dm || py === cursor.getFullYear());
            return (
              <button key={m} type="button" role="gridcell" tabIndex={isC ? 0 : -1} ref={focusIf(isC)} aria-selected={isP} aria-disabled={off || undefined} aria-label={MONFULL[m] + (dm ? "" : " " + at.getFullYear())}
                onClick={() => { if (!off) show("days", clamp(at)); }}
                className={cx(cell(!dm && today.getFullYear() === cursor.getFullYear() && today.getMonth() === m, isP, off), "mji-dp__big")}>
                {MON[m]}
              </button>
            );
          })}
        </div>
      ) : null}
      {view === "years" ? (
        <div role="grid" onKeyDown={onGridKey} className="mji-dp__grid">
          {Array.from({ length: PAGE }, (_, i) => {
            const yr = yearStart + i, at = inMonth(cursor, cursor.getMonth(), yr), isC = yr === cursor.getFullYear();
            const off = outOfRange(new Date(yr, 0, 1), "year");
            return (
              <button key={yr} type="button" role="gridcell" tabIndex={isC ? 0 : -1} ref={focusIf(isC)} aria-selected={py === yr} aria-disabled={off || undefined}
                onClick={() => { if (!off) show("months", at); }} className={cx(cell(today.getFullYear() === yr, py === yr, off), "mji-dp__big")}>
                {yr}
              </button>
            );
          })}
        </div>
      ) : null}
      {p.clearable || !dm ? (
        <div className="mji-dp__foot">
          {!dm && !blocked(today) ? <button type="button" className="mji-dp__today" onClick={() => pick(today)}>Today</button> : <span />}
          {p.clearable && value ? <button type="button" className="mji-dp__clear" onClick={() => { setVal(""); close(true); }}>Clear</button> : null}
        </div>
      ) : null}
    </div>
  ) : null;

  const picker = (
    <div
      className="mji-dp"
      onBlur={(e) => { if (e.currentTarget.contains(e.relatedTarget as Node | null)) return; setOpen(false); p.onBlur?.(); }}
      onKeyDown={(e) => { if (e.key !== "Escape" || !open) return; e.stopPropagation(); if (view !== "days") show("days"); else close(true); }}
    >
      {trigger}
      {panel}
    </div>
  );
  if (!p.label) return <div className="mji">{picker}</div>;
  return (
    <div className={cx("mji mji-field", p.fieldClassName)}>
      <label htmlFor={fid} className="mji-field__label">{p.label}</label>
      {picker}
      {p.hint ? <small className="mji-field__msg">{p.hint}</small> : null}
    </div>
  );
}
