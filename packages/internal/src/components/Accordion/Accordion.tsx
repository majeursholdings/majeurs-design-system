"use client";
import { useId, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx, useControllable } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import { useMotion } from "../../lib/motion";
import "../../styles/base.css";
import "./Accordion.css";

export interface AccordionItem {
  title: ReactNode;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Index of the open item, or -1 for none. */
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  className?: string;
}

export function Accordion({ items, value, defaultValue = 0, onChange, className }: AccordionProps) {
  const [open, setOpen] = useControllable(value, defaultValue);
  const uid = useId();
  const m = useMotion();
  return (
    <div className={cx("mji mji-acc", className)}>
      {items.map((it, i) => {
        const o = open === i;
        return (
          <div key={i} className={cx("mji-acc__item", o && "is-open")}>
            <h3 className="mji-acc__h">
              <button
                type="button"
                id={`${uid}-t${i}`}
                aria-expanded={o}
                aria-controls={`${uid}-p${i}`}
                className="mji-acc__trigger"
                onClick={() => {
                  const n = o ? -1 : i;
                  setOpen(n);
                  onChange?.(n);
                }}
              >
                {it.title}
                <motion.span className="mji-acc__chev" initial={false} animate={{ rotate: o ? 180 : 0 }} transition={m.quick}>
                  <Icon name="chevD" size={16} />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {o ? (
                <motion.div
                  key="panel"
                  id={`${uid}-p${i}`}
                  role="region"
                  aria-labelledby={`${uid}-t${i}`}
                  className="mji-acc__panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={m.quick}
                >
                  <div className="mji-acc__inner">{it.content}</div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
