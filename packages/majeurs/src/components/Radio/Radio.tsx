"use client";
import { useId, useState, type ReactNode } from "react";
import "../../styles/base.css";
import "./Radio.css";

export type RadioOption = { value: string; label: ReactNode; disabled?: boolean };

export type RadioProps = {
  options: RadioOption[];
  /** Controlled value. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
  /** Accessible name for the group. */
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
};

/** Radio group for exclusive choices. Arrow keys move between options (native radios). */
export function Radio({ options, value, defaultValue = "", onChange, name, disabled, className, ...aria }: RadioProps) {
  const auto = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value !== undefined ? value : inner;
  return (
    <div role="radiogroup" className={["mjs-radios", className].filter(Boolean).join(" ")} {...aria}>
      {options.map((o) => (
        <label key={o.value} className={["mjs-check", (disabled || o.disabled) && "is-disabled"].filter(Boolean).join(" ")}>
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
