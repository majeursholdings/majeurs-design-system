"use client";
import { useId, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import { useModal } from "../../lib/useModal";
import { useMotion } from "../../lib/motion";
import "../../styles/base.css";
import "./Dialog.css";

export interface DialogProps {
  open: boolean;
  onClose?: () => void;
  title?: ReactNode;
  description?: ReactNode;
  /** Right-aligned actions row. */
  footer?: ReactNode;
  children?: ReactNode;
  /** Position inside the nearest positioned ancestor instead of covering the viewport (previews, embedded demos). */
  contained?: boolean;
  className?: string;
}

/** Modal dialog: the overlay fades, the panel scales 0.96 to 1 and lifts 8px. */
export function Dialog(props: DialogProps) {
  return <AnimatePresence>{props.open ? <DialogPanel key="dialog" {...props} /> : null}</AnimatePresence>;
}

function DialogPanel({ onClose, title, description, footer, children, contained, className }: DialogProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const m = useMotion();
  useModal(true, ref, onClose);
  return (
    <motion.div
      className={cx("mji mji-overlay", contained && "mji-overlay--contained")}
      onClick={onClose}
      initial={m.reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={m.out}
    >
      <motion.div
        ref={ref}
        initial={m.reduce ? false : { opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={m.out}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={cx("mji-dialog", className)}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="mji-dialog__x" aria-label="Close" onClick={onClose}>
          <Icon name="x" size={16} />
        </button>
        {title ? (
          <h3 id={titleId} className="mji-dialog__title">
            {title}
          </h3>
        ) : null}
        {description ? <p className="mji-dialog__desc">{description}</p> : null}
        {children}
        {footer ? <div className="mji-dialog__foot">{footer}</div> : null}
      </motion.div>
    </motion.div>
  );
}
