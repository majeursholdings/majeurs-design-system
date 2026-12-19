"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { useMotionPrefs } from "../../lib/motion";
import "../../styles/base.css";
import "./Switch.css";

export type SwitchProps = {
  /** Accessible name (the switch has no visible label). */
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
  className?: string;
};

/** On/off toggle. In Mande the on-state is red (secondary), following the product source. */
export function Switch({ label, checked, defaultChecked = false, onChange, disabled, id, className }: SwitchProps) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  const { spring } = useMotionPrefs();
  return (
    <button
      type="button"
      role="switch"
      id={id}
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      className={cx("mjm-switch", on && "is-on", className)}
      onClick={() => {
        setInner(!on);
        onChange?.(!on);
      }}
    >
      <motion.span className="mjm-switch__thumb" initial={false} animate={{ x: on ? 16 : 0 }} transition={spring} />
    </button>
  );
}
