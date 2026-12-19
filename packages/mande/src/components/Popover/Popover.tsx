"use client";

import { cloneElement, isValidElement, useEffect, useId, useRef, useState, type MouseEvent, type ReactElement, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { useMotionPrefs } from "../../lib/motion";
import "../../styles/base.css";
import "./Popover.css";

export type PopoverProps = {
  /** The element that opens the panel (usually a Button). It receives aria-expanded and the click handler. */
  trigger: ReactNode;
  children?: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

/** Anchored panel opened from a trigger. Closes on Escape and outside click. */
export function Popover({ trigger, children, defaultOpen = false, open, onOpenChange, className }: PopoverProps) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open !== undefined ? open : inner;
  const root = useRef<HTMLSpanElement | null>(null);
  const panelId = useId();
  const { reduce, fast } = useMotionPrefs();

  function set(v: boolean) {
    setInner(v);
    onOpenChange?.(v);
  }

  useEffect(() => {
    if (!isOpen) return;
    const down = (e: globalThis.MouseEvent) => {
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

  const toggle = () => set(!isOpen);
  const aria = { "aria-expanded": isOpen, "aria-haspopup": "dialog" as const, "aria-controls": isOpen ? panelId : undefined };
  const trig = isValidElement(trigger) ? (
    cloneElement(trigger as ReactElement<Record<string, unknown>>, {
      ...aria,
      onClick: (e: MouseEvent) => {
        (trigger.props as { onClick?: (e: MouseEvent) => void }).onClick?.(e);
        toggle();
      },
    })
  ) : (
    <button type="button" className="mjm-pop__btn" {...aria} onClick={toggle}>
      {trigger}
    </button>
  );

  return (
    <span ref={root} className={cx("mjm-pop", className)}>
      {trig}
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id={panelId}
            className="mjm-pop__box"
            role="dialog"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -4 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -4 }}
            transition={fast}
          >
            {children}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
