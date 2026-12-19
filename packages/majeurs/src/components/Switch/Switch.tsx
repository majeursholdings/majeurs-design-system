"use client";
import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import "./Switch.css";

export type SwitchProps = {
  /** Controlled state. */
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** Accessible name (there is no visible label). */
  label?: string;
  id?: string;
  className?: string;
};

/** On/off toggle. On state is black in the Majeurs theme. */
export function Switch({ checked, defaultChecked = false, onChange, disabled, label, id, className }: SwitchProps) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  return (
    <MotionConfig reducedMotion="user">
    <button
      type="button"
      role="switch"
      id={id}
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      className={["mjs-switch", on && "is-on", className].filter(Boolean).join(" ")}
      onClick={() => {
        setInner(!on);
        onChange?.(!on);
      }}
    >
      <motion.span className="mjs-switch__thumb" initial={false} animate={{ x: on ? 16 : 0 }} transition={{ type: "spring", stiffness: 380, damping: 32 }} />
    </button>
    </MotionConfig>
  );
}
