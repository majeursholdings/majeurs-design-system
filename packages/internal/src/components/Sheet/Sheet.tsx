"use client";
import { useId, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import { useModal } from "../../lib/useModal";
import { useMotion } from "../../lib/motion";
import "../../styles/base.css";
import "./Sheet.css";

export interface SheetProps {
  open: boolean;
  onClose?: () => void;
  title: ReactNode;
  side?: "left" | "right";
  children?: ReactNode;
  /** Position inside the nearest positioned ancestor instead of covering the viewport. */
  contained?: boolean;
  className?: string;
}

/** Side panel for secondary tasks: slides in from its side with ease in, ease out; the scrim fades. For a form drawer with a footer, see InternalDrawer. */
export function Sheet(props: SheetProps) {
  return <AnimatePresence>{props.open ? <SheetPanel key="sheet" {...props} /> : null}</AnimatePresence>;
}

function SheetPanel({ onClose, title, side = "right", children, contained, className }: SheetProps) {
  const ref = useRef<HTMLElement>(null);
  const titleId = useId();
  const m = useMotion();
  useModal(true, ref, onClose);
  const off = side === "left" ? "-100%" : "100%";
  return (
    <div className={cx("mji mji-sheetwrap", contained && "mji-sheetwrap--contained", `mji-sheetwrap--${side}`)} onClick={onClose}>
      <motion.div className="mji-sheet__scrim" initial={m.reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={m.fade} />
      <motion.aside
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cx("mji-sheet", className)}
        initial={m.reduce ? false : { x: off }}
        animate={{ x: 0 }}
        exit={{ x: off, transition: m.out }}
        transition={m.spring}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mji-sheet__head">
          <h3 id={titleId}>{title}</h3>
          <button type="button" className="mji-iconbtn mji-iconbtn--md" aria-label="Close" onClick={onClose}>
            <Icon name="x" size={16} />
          </button>
        </div>
        <div className="mji-sheet__body">{children}</div>
      </motion.aside>
    </div>
  );
}
