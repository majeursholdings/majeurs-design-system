"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { MjmIcon } from "../../lib/icons";
import { useMotionPrefs } from "../../lib/motion";
import "../../styles/base.css";
import "./Accordion.css";

export type AccordionItem = { title: ReactNode; content: ReactNode };

export type AccordionProps = {
  items: AccordionItem[];
  /** Index open at first (uncontrolled). -1 for none. Default 0. */
  defaultOpen?: number;
  /** Controlled open index (-1 for none). */
  open?: number;
  onOpenChange?: (index: number) => void;
  className?: string;
};

/** Single-open expandable list (FAQ). The panel animates its height and the chevron turns. The trigger hovers to the secondary red. */
export function Accordion({ items, defaultOpen = 0, open, onOpenChange, className }: AccordionProps) {
  const base = useId();
  const [inner, setInner] = useState(defaultOpen);
  const current = open !== undefined ? open : inner;
  const { reduce, fast } = useMotionPrefs();
  return (
    <div className={cx("mjm-acc", className)}>
      {items.map((it, i) => {
        const o = current === i;
        return (
          <div key={i} className={cx("mjm-acc__item", o && "is-open")}>
            <h3 className="mjm-acc__h">
              <button
                type="button"
                id={`${base}-t${i}`}
                aria-expanded={o}
                aria-controls={o ? `${base}-p${i}` : undefined}
                className="mjm-acc__trigger"
                onClick={() => {
                  const next = o ? -1 : i;
                  setInner(next);
                  onOpenChange?.(next);
                }}
              >
                {it.title}
                <motion.span className="mjm-acc__chev" aria-hidden="true" initial={false} animate={{ rotate: o ? 180 : 0 }} transition={fast}>
                  <MjmIcon name="down" size={16} />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {o ? (
                <motion.div
                  key="panel"
                  id={`${base}-p${i}`}
                  role="region"
                  aria-labelledby={`${base}-t${i}`}
                  className="mjm-acc__panel"
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ ...fast, duration: reduce ? 0 : 0.22 }}
                >
                  <div className="mjm-acc__inner">{it.content}</div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
