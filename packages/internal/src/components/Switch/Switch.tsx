"use client";
import { motion } from "framer-motion";
import { useControllable, cx } from "../../lib/cx";
import { useMotion } from "../../lib/motion";
import "../../styles/base.css";
import "./Switch.css";

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** Accessible name (a switch has no visible text of its own). */
  label: string;
  className?: string;
  id?: string;
}

export function Switch({ checked, defaultChecked = false, onChange, disabled, label, className, id }: SwitchProps) {
  const [on, setOn] = useControllable(checked, defaultChecked);
  const m = useMotion();
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      className={cx("mji mji-switch", on && "is-on", className)}
      onClick={() => {
        setOn(!on);
        onChange?.(!on);
      }}
    >
      <motion.span className="mji-switch__thumb" initial={false} animate={{ x: on ? 16 : 0 }} transition={m.spring} />
    </button>
  );
}
