"use client";

import { useId, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { MjmIcon } from "../../lib/icons";
import { useMotionPrefs } from "../../lib/motion";
import { useModal } from "../../lib/useModal";
import "../../styles/base.css";
import "./Sheet.css";

export type SheetProps = {
  open: boolean;
  onClose?: () => void;
  title: ReactNode;
  /** Edge the sheet slides from. Default right. */
  side?: "left" | "right" | "top" | "bottom";
  children?: ReactNode;
  className?: string;
};

const OFFSET = {
  right: { x: "100%" },
  left: { x: "-100%" },
  top: { y: "-100%" },
  bottom: { y: "100%" },
} as const;
const REST = { x: "0%", y: "0%" };

/** Side sheet for filters, details and carts. Slides in from its edge with ease in, ease out; Escape and overlay click close it; Tab is trapped. */
export function Sheet({ open, onClose, title, side = "right", children, className }: SheetProps) {
  const ref = useModal(open, onClose);
  const titleId = useId();
  const { reduce, spring, fade } = useMotionPrefs();
  const off = reduce ? {} : OFFSET[side];
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="overlay"
          className="mjm mjm-sheet-overlay"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={fade}
        >
          <motion.aside
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className={cx("mjm-sheet", `mjm-sheet--${side}`, className)}
            onClick={(e) => e.stopPropagation()}
            initial={off}
            animate={reduce ? {} : REST}
            exit={off}
            transition={spring}
          >
            <div className="mjm-sheet__head">
              <h3 id={titleId}>{title}</h3>
              <button type="button" aria-label="Close" onClick={onClose}>
                <MjmIcon name="close" size={18} />
              </button>
            </div>
            <div className="mjm-sheet__body">{children}</div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
