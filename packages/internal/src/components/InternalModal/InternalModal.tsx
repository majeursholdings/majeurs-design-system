"use client";
import { useId, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import { useModal } from "../../lib/useModal";
import { useMotion } from "../../lib/motion";
import { Button } from "../Button/Button";
import "../../styles/base.css";
import "./InternalModal.css";

export interface InternalModalProps {
  /** Defaults to true; pass false to unmount. */
  open?: boolean;
  /** "confirm" = destructive confirmation (icon, Cancel / Delete). "dialog" = free-form content. */
  kind?: "confirm" | "dialog";
  title: string;
  /** Sub-title, shown for kind="dialog". */
  description?: ReactNode;
  children?: ReactNode;
  cancelLabel?: string;
  confirmLabel?: string;
  /** Optional middle action (outlined danger) for confirm modals. */
  alternative?: { label: string; onClick: () => void };
  onCancel?: () => void;
  onConfirm?: () => void;
  /** Closes a kind="dialog" modal. Falls back to onCancel. */
  onClose?: () => void;
  /** Disables actions and ignores Escape / backdrop while something is saving. */
  busy?: boolean;
  /** Cover the nearest positioned ancestor instead of the viewport. Default true; pass false for a full-page overlay. */
  contained?: boolean;
  className?: string;
}

/** Confirm or free-form modal: the scrim fades, the panel scales 0.96 to 1 and lifts 8px. */
export function InternalModal({ open = true, ...rest }: InternalModalProps) {
  return <AnimatePresence>{open ? <ModalPanel key="modal" {...rest} /> : null}</AnimatePresence>;
}

function ModalPanel({
  kind = "confirm",
  title,
  description,
  children,
  cancelLabel = "Cancel",
  confirmLabel = "Delete",
  alternative,
  onCancel,
  onConfirm,
  onClose,
  busy = false,
  contained = true,
  className,
}: Omit<InternalModalProps, "open">) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const m = useMotion();
  const confirm = kind === "confirm";
  const close = confirm ? onCancel : (onClose ?? onCancel);
  useModal(true, ref, () => {
    if (!busy) close?.();
  });
  return (
    <motion.div
      className={cx("mji mji-scrim", contained && "mji-scrim--contained")}
      onClick={() => !busy && close?.()}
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
        role={confirm ? "alertdialog" : "dialog"}
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cx("mji-modal", className)}
        onClick={(e) => e.stopPropagation()}
      >
        {confirm ? (
          <span className="mji-modal__icon" aria-hidden="true">
            <Icon name="alert" size={20} />
          </span>
        ) : null}
        <div className="mji-modal__titles">
          <h2 id={titleId} className="mji-modal__title">
            {title}
          </h2>
          {!confirm && description ? <p className="mji-modal__desc">{description}</p> : null}
        </div>
        {confirm ? <div className="mji-modal__body">{children}</div> : children}
        {confirm ? (
          <div className="mji-modal__actions">
            <Button variant="secondary" onClick={onCancel} disabled={busy} data-autofocus>
              {cancelLabel}
            </Button>
            {alternative ? (
              <Button variant="danger" onClick={alternative.onClick} disabled={busy}>
                {alternative.label}
              </Button>
            ) : null}
            <Button variant="dangerSolid" onClick={onConfirm} disabled={busy}>
              {confirmLabel}
            </Button>
          </div>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
