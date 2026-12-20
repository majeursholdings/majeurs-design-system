"use client";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import "./Popover.css";

export type PopoverProps = {
  /** Content of the trigger. Rendered inside a <button>, so pass text or an icon, not another button. */
  trigger: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  /** Controlled open state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

/** Anchored panel opened from a trigger. Escape and outside click close it. */
export function Popover({ trigger, children, defaultOpen = false, open, onOpenChange, className }: PopoverProps) {
  const uid = useId();
  const root = useRef<HTMLSpanElement>(null);
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open !== undefined ? open : inner;
  const set = (v: boolean) => {
    setInner(v);
    onOpenChange?.(v);
  };

  useEffect(() => {
    if (!isOpen) return;
    const down = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) {
        setInner(false);
        onOpenChange?.(false);
      }
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setInner(false);
        onOpenChange?.(false);
      }
    };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", down);
      document.removeEventListener("keydown", key);
    };
  }, [isOpen, onOpenChange]);

  return (
    <MotionConfig reducedMotion="user">
    <span ref={root} className={["mjs-pop", className].filter(Boolean).join(" ")}>
      <button type="button" className="mjs-pop__trigger" aria-haspopup="dialog" aria-expanded={isOpen} aria-controls={isOpen ? uid : undefined} onClick={() => set(!isOpen)}>
        {trigger}
      </button>
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            key="box"
            id={uid}
            role="dialog"
            className="mjs-pop__box"
            style={{ transformOrigin: "top left" }}
            initial={{ opacity: 0, scale: 0.97, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.16, ease: "easeInOut" } }}
            exit={{ opacity: 0, scale: 0.97, y: -4, transition: { duration: 0.12, ease: "easeInOut" } }}
          >
            {children}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </span>
    </MotionConfig>
  );
}
