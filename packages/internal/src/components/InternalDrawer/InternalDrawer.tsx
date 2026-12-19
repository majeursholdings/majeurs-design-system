"use client";
import { useId, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import { useModal } from "../../lib/useModal";
import { useMotion } from "../../lib/motion";
import "../../styles/base.css";
import "./InternalDrawer.css";

export interface InternalDrawerProps {
  /** Defaults to true; pass false to unmount. */
  open?: boolean;
  onClose?: () => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  /** Action row pinned to the bottom (Save / Cancel). */
  footer?: ReactNode;
  /** Cover the nearest positioned ancestor instead of the viewport. Default true. */
  contained?: boolean;
  className?: string;
}

/** Right-hand drawer for create/edit forms (560px wide). */
export function InternalDrawer({ open = true, ...rest }: InternalDrawerProps) {
  return <AnimatePresence>{open ? <DrawerPanel key="drawer" {...rest} /> : null}</AnimatePresence>;
}

function DrawerPanel({ onClose, title, description, children, footer, contained = true, className }: Omit<InternalDrawerProps, "open">) {
  const ref = useRef<HTMLElement>(null);
  const titleId = useId();
  const m = useMotion();
  useModal(true, ref, onClose);
  return (
    <div className={cx("mji mji-drawerwrap", contained && "mji-drawerwrap--contained")}>
      <motion.div className="mji-drawer__scrim" onClick={onClose} initial={m.reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={m.fade} />
      <motion.section
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cx("mji-drawer", className)}
        initial={m.reduce ? false : { x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%", transition: m.out }}
        transition={m.spring}
      >
        <div className="mji-drawer__head">
          <div className="mji-drawer__titles">
            <h2 id={titleId} className="mji-h2">
              {title}
            </h2>
            {description ? <p className="mji-drawer__desc">{description}</p> : null}
          </div>
          <button type="button" className="mji-iconbtn mji-iconbtn--md" aria-label="Close" title="Close" onClick={onClose}>
            <Icon name="x" size={16} />
          </button>
        </div>
        <div className="mji-drawer__body">{children}</div>
        {footer ? <div className="mji-drawer__foot">{footer}</div> : null}
      </motion.section>
    </div>
  );
}
