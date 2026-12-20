"use client";
import { useId, useRef, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import "../../styles/base.css";
import "./Dialog.css";
import { useModal } from "./useModal";

export type DialogProps = {
  open: boolean;
  onClose?: () => void;
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Action buttons, right aligned. */
  footer?: ReactNode;
  className?: string;
};

function DialogPanel({ onClose, title, description, children, footer, className }: Omit<DialogProps, "open">) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId();
  const reduce = useReducedMotion();
  useModal(true, onClose, ref);
  return (
    <motion.div
      className="mjs-overlay"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.18, ease: "easeInOut" } }}
      exit={{ opacity: 0, transition: { duration: 0.15, ease: "easeInOut" } }}
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.2, ease: "easeInOut" } }}
        exit={{ opacity: 0, scale: 0.98, y: 4, transition: { duration: 0.15, ease: "easeInOut" } }}
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? `${uid}-t` : undefined}
        aria-describedby={description ? `${uid}-d` : undefined}
        tabIndex={-1}
        className={["mjs-dialog", className].filter(Boolean).join(" ")}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="mjs-dialog__x" aria-label="Close" onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
        {title ? (
          <h3 id={`${uid}-t`} className="mjs-dialog__title">
            {title}
          </h3>
        ) : null}
        {description ? (
          <p id={`${uid}-d`} className="mjs-dialog__desc">
            {description}
          </p>
        ) : null}
        {children}
        {footer ? <div className="mjs-dialog__foot">{footer}</div> : null}
      </motion.div>
    </motion.div>
  );
}

/** Modal dialog: square, white, Nordique Pro title. Escape and the scrim close it; focus is trapped. */
export function Dialog({ open, ...rest }: DialogProps) {
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{open ? <DialogPanel key="dialog" {...rest} /> : null}</AnimatePresence>
    </MotionConfig>
  );
}
