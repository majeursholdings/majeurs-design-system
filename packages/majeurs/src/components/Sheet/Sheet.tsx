"use client";
import { useId, useRef, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import "../../styles/base.css";
import "./Sheet.css";
import { useModal } from "../Dialog/useModal";

export type SheetSide = "left" | "right" | "top" | "bottom";

export type SheetProps = {
  open: boolean;
  onClose?: () => void;
  title?: ReactNode;
  /** Edge the sheet slides from. Default "right". */
  side?: SheetSide;
  children?: ReactNode;
  className?: string;
};

const from = (side: SheetSide) => (side === "left" ? { x: "-100%" } : side === "top" ? { y: "-100%" } : side === "bottom" ? { y: "100%" } : { x: "100%" });
const rest = { x: "0%", y: "0%" };

function SheetPanel({ onClose, title, side, children, className }: Omit<SheetProps, "open"> & { side: SheetSide }) {
  const ref = useRef<HTMLElement>(null);
  const uid = useId();
  const reduce = useReducedMotion();
  useModal(true, onClose, ref);
  return (
    <motion.div
      className={["mjs-overlay", "mjs-overlay--sheet", `mjs-overlay--${side}`].join(" ")}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.2, ease: "easeInOut" } }}
      exit={{ opacity: 0, transition: { duration: 0.2, ease: "easeInOut" } }}
    >
      <motion.aside
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? `${uid}-t` : undefined}
        tabIndex={-1}
        className={["mjs-sheet", `mjs-sheet--${side}`, className].filter(Boolean).join(" ")}
        onClick={(e) => e.stopPropagation()}
        initial={reduce ? false : from(side)}
        animate={{ ...rest, transition: { type: "spring", stiffness: 380, damping: 32 } }}
        exit={{ ...from(side), transition: { duration: 0.22, ease: "easeInOut" } }}
      >
        <div className="mjs-sheet__head">
          <h3 id={`${uid}-t`}>{title}</h3>
          <button type="button" aria-label="Close" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <div className="mjs-sheet__body">{children}</div>
      </motion.aside>
    </motion.div>
  );
}

/** Side sheet for filters, details and carts. Slides in from `side` with a spring; the scrim fades. */
export function Sheet({ open, onClose, title, side = "right", children, className }: SheetProps) {
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open ? (
          <SheetPanel key="sheet" onClose={onClose} title={title} side={side} className={className}>
            {children}
          </SheetPanel>
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
}
