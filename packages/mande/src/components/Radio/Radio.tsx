"use client";

import { useId, useState } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./Radio.css";

export type RadioOption = { value: string; label: string; disabled?: boolean };

export type RadioProps = {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
  /** Accessible name for the group. */
  "aria-label"?: string;
  className?: string;
};

/** Radio group for exclusive choices. Arrow keys move between options (native radio behaviour). */
export function Radio({ options, value, defaultValue = "", onChange, name, disabled, className, ...aria }: RadioProps) {
  const auto = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value !== undefined ? value : inner;
  return (
    <div role="radiogroup" aria-label={aria["aria-label"]} className={cx("mjm-radios", className)}>
      {options.map((o) => (
        <label key={o.value} className={cx("mjm-check", (disabled || o.disabled) && "is-disabled")}>
          <input
            type="radio"
            name={name ?? auto}
            value={o.value}
            checked={current === o.value}
            disabled={disabled || o.disabled}
            onChange={() => {
              setInner(o.value);
              onChange?.(o.value);
            }}
          />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );
}
