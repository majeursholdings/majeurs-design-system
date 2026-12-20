"use client";
import { useId, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import "./CurrencySwitcher.css";

export type CurrencyOption = { code: string; label: string; flag: string };

export type CurrencySwitcherProps = {
  /** Current currency code. Default "NGN". */
  currency?: string;
  options?: CurrencyOption[];
  defaultOpen?: boolean;
  onChange?: (code: string) => void;
  className?: string;
};

const DEFAULTS: CurrencyOption[] = [
  { code: "USD", label: "USD", flag: "🇺🇸" },
  { code: "NGN", label: "NGN", flag: "🇳🇬" },
  { code: "GBP", label: "GBP", flag: "🇬🇧" },
  { code: "EUR", label: "EUR", flag: "🇪🇺" },
];

/** Header currency dropdown: flag, code and chevron; the current currency is gold in the list. */
export function CurrencySwitcher({ currency = "NGN", options = DEFAULTS, defaultOpen = false, onChange, className }: CurrencySwitcherProps) {
  const uid = useId();
  const [code, setCode] = useState(currency);
  const [open, setOpen] = useState(defaultOpen);
  const cur = options.find((c) => c.code === code) ?? options[0];
  return (
    <MotionConfig reducedMotion="user">
    <div
      className={["mjs-cur", className].filter(Boolean).join(" ")}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button type="button" className="mjs-cur__btn" aria-label={`Currency: ${cur.code}. Change currency`} aria-expanded={open} aria-controls={uid} onClick={() => setOpen(!open)}>
        <span aria-hidden="true" className="mjs-cur__flag">
          {cur.flag}
        </span>
        <span className="mjs-cur__code">{cur.code}</span>
        <motion.svg className="mjs-cur__chev" initial={false} animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.15, ease: "easeInOut" }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </motion.svg>
      </button>
      <AnimatePresence>
      {open ? (
        <motion.ul key="list" id={uid} className="mjs-cur__list" style={{ transformOrigin: "top right" }} initial={{ opacity: 0, scale: 0.97, y: -4 }} animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.15, ease: "easeInOut" } }} exit={{ opacity: 0, scale: 0.97, y: -4, transition: { duration: 0.1, ease: "easeInOut" } }}>
          {options.map((c) => (
            <li key={c.code}>
              <a
                href={`?currency=${c.code}`}
                aria-current={c.code === cur.code ? "true" : undefined}
                className={["mjs-cur__opt", c.code === cur.code && "is-current"].filter(Boolean).join(" ")}
                onClick={(e) => {
                  e.preventDefault();
                  setCode(c.code);
                  setOpen(false);
                  onChange?.(c.code);
                }}
              >
                <span aria-hidden="true">{c.flag}</span>
                {c.label}
              </a>
            </li>
          ))}
        </motion.ul>
      ) : null}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}
