"use client";
import { useId, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cx, useControllable } from "../../lib/cx";
import { useMotion } from "../../lib/motion";
import "../../styles/base.css";
import "./InternalSegmentedControl.css";

export interface SegmentedOption {
  value: string;
  label: ReactNode;
}

export interface InternalSegmentedControlProps {
  options: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Accessible name of the group. */
  label: string;
  className?: string;
}

/** Segmented choice; the active thumb slides between options. */
export function InternalSegmentedControl({ options, value, defaultValue, onChange, label, className }: InternalSegmentedControlProps) {
  const [current, setCurrent] = useControllable(value, defaultValue ?? options[0]?.value ?? "");
  const uid = useId();
  const m = useMotion();
  return (
    <div role="group" aria-label={label} className={cx("mji mji-seg", className)}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={current === o.value}
          className="mji-seg__btn"
          onClick={() => {
            setCurrent(o.value);
            onChange?.(o.value);
          }}
        >
          {current === o.value ? <motion.span layoutId={`${uid}-thumb`} className="mji-seg__thumb" aria-hidden="true" transition={m.spring} /> : null}
          <span className="mji-seg__lbl">{o.label}</span>
        </button>
      ))}
    </div>
  );
}
