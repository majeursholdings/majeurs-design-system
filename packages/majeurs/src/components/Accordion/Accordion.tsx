"use client";
import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import "./Accordion.css";

export type AccordionItem = { title: ReactNode; content: ReactNode };

export type AccordionProps = {
  items: AccordionItem[];
  /** Index open initially. -1 for all closed. Default 0. */
  defaultOpen?: number;
  /** Controlled open index (-1 for none). */
  open?: number;
  onChange?: (index: number) => void;
  className?: string;
};

/** Expandable list, one panel open at a time. The trigger turns gold on hover. */
export function Accordion({ items, defaultOpen = 0, open, onChange, className }: AccordionProps) {
  const uid = useId();
  const [inner, setInner] = useState(defaultOpen);
  const current = open !== undefined ? open : inner;
  return (
    <MotionConfig reducedMotion="user">
    <div className={["mjs-acc", className].filter(Boolean).join(" ")}>
      {items.map((it, i) => {
        const isOpen = current === i;
        return (
          <div key={i} className={["mjs-acc__item", isOpen && "is-open"].filter(Boolean).join(" ")}>
            <h3 className="mjs-acc__h">
              <button
                type="button"
                id={`${uid}-t${i}`}
                aria-expanded={isOpen}
                aria-controls={`${uid}-p${i}`}
                className="mjs-acc__trigger"
                onClick={() => {
                  const next = isOpen ? -1 : i;
                  setInner(next);
                  onChange?.(next);
                }}
              >
                {it.title}
                <motion.svg className="mjs-acc__chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" initial={false} animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2, ease: "easeInOut" }}>
                  <path d="m6 9 6 6 6-6" />
                </motion.svg>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="panel"
                  id={`${uid}-p${i}`}
                  role="region"
                  aria-labelledby={`${uid}-t${i}`}
                  className="mjs-acc__panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1, transition: { duration: 0.22, ease: "easeInOut" } }}
                  exit={{ height: 0, opacity: 0, transition: { duration: 0.18, ease: "easeInOut" } }}
                >
                  <div className="mjs-acc__body">{it.content}</div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
    </MotionConfig>
  );
}
