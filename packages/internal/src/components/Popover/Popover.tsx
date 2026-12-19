"use client";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx, useControllable } from "../../lib/cx";
import { useMotion } from "../../lib/motion";
import "../../styles/base.css";
import "./Popover.css";

export interface PopoverProps {
  /** The element that toggles the popover; should itself be focusable (a Button). */
  trigger: ReactNode;
  children?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Accessible name for the popover panel. */
  "aria-label"?: string;
  className?: string;
}

export function Popover({ trigger, children, open, defaultOpen = false, onOpenChange, className, ...aria }: PopoverProps) {
  const [isOpen, setOpen] = useControllable(open, defaultOpen);
  const root = useRef<HTMLSpanElement>(null);
  const id = useId();
  const m = useMotion();
  function set(v: boolean) {
    setOpen(v);
    onOpenChange?.(v);
  }
  useEffect(() => {
    if (!isOpen) return;
    function down(e: MouseEvent) {
      if (root.current && !root.current.contains(e.target as Node)) set(false);
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        set(false);
        root.current?.querySelector<HTMLElement>("button,[href],[tabindex]")?.focus();
      }
    }
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", down);
      document.removeEventListener("keydown", key);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);
  return (
    <span ref={root} className={cx("mji mji-pop", className)}>
      <span aria-haspopup="dialog" aria-expanded={isOpen} aria-controls={isOpen ? id : undefined} onClick={() => set(!isOpen)} className="mji-pop__trigger">
        {trigger}
      </span>
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            key="box"
            id={id}
            role="dialog"
            aria-label={aria["aria-label"]}
            className="mji-pop__box"
            initial={m.reduce ? false : { opacity: 0, scale: 0.97, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -4 }}
            transition={m.quick}
          >
            {children}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
