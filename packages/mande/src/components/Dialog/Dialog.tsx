"use client";

import { useId, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { MjmIcon } from "../../lib/icons";
import { useMotionPrefs } from "../../lib/motion";
import { useModal } from "../../lib/useModal";
import "../../styles/base.css";
import "./Dialog.css";

export type DialogProps = {
  open: boolean;
  onClose?: () => void;
  title?: ReactNode;
  description?: ReactNode;
  /** Footer actions, right-aligned (e.g. Buttons). */
  footer?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/** Modal dialog, 12px radius. Escape and overlay click close it; Tab is trapped; focus returns to the opener. */
export function Dialog({ open, onClose, title, description, footer, children, className }: DialogProps) {
  const ref = useModal(open, onClose);
  const titleId = useId();
  const descId = useId();
  const { reduce, spring, fade } = useMotionPrefs();
  return (
    <AnimatePresence>
      {open ? (
    <motion.div key="overlay" className="mjm mjm-overlay" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={fade}>
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={cx("mjm-dialog", className)}
        onClick={(e) => e.stopPropagation()}
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
        transition={reduce ? fade : spring}
      >
        <button type="button" className="mjm-dialog__x" aria-label="Close" onClick={onClose}>
          <MjmIcon name="close" size={18} />
        </button>
        {title ? (
          <h3 id={titleId} className="mjm-dialog__title">
            {title}
          </h3>
        ) : null}
        {description ? (
          <p id={descId} className="mjm-dialog__desc">
            {description}
          </p>
        ) : null}
        {children}
        {footer ? <div className="mjm-dialog__foot">{footer}</div> : null}
      </motion.div>
    </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
