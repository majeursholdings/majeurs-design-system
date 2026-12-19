"use client";
import { AnimatePresence, motion } from "framer-motion";
import { cx, useControllable } from "../../lib/cx";
import { Icon, type IconName } from "../../lib/icons";
import { useMotion } from "../../lib/motion";
import { InternalSegmentedControl } from "../InternalSegmentedControl/InternalSegmentedControl";
import "../../styles/base.css";
import "./InternalThemeToggle.css";

export type ThemeChoice = "light" | "dark" | "system";

export interface InternalThemeToggleProps {
  value?: ThemeChoice;
  defaultValue?: ThemeChoice;
  /** Wire this to your theme state; set data-theme to "internal" or "internal-dark" on the root. */
  onChange?: (value: ThemeChoice) => void;
  className?: string;
}

const ICON: Record<ThemeChoice, IconName> = { light: "sun", dark: "moon", system: "settings" };

/** Light / Dark / System control with a sliding thumb; the icon beside it swaps (rotate and fade) with the choice. */
export function InternalThemeToggle({ value, defaultValue = "light", onChange, className }: InternalThemeToggleProps) {
  const [current, setCurrent] = useControllable<ThemeChoice>(value, defaultValue);
  const m = useMotion();
  return (
    <span className="mji mji-theme">
      <span className="mji-theme__icon" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={current}
            className="mji-theme__glyph"
            initial={m.reduce ? false : { opacity: 0, rotate: -60, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 60, scale: 0.7 }}
            transition={m.quick}
          >
            <Icon name={ICON[current]} size={18} />
          </motion.span>
        </AnimatePresence>
      </span>
      <InternalSegmentedControl
        label="Colour theme"
        value={current}
        onChange={(v) => {
          setCurrent(v as ThemeChoice);
          onChange?.(v as ThemeChoice);
        }}
        className={cx(className)}
        options={[
          { value: "light", label: "Light" },
          { value: "dark", label: "Dark" },
          { value: "system", label: "System" },
        ]}
      />
    </span>
  );
}
