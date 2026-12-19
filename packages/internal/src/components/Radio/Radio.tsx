import { useId, type ReactNode } from "react";
import { cx, useControllable } from "../../lib/cx";
import "../../styles/base.css";
import "./Radio.css";

export interface RadioOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface RadioProps {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Shared input name; generated when omitted. */
  name?: string;
  disabled?: boolean;
  /** Accessible name of the group. */
  "aria-label"?: string;
  className?: string;
}

export function Radio({ options, value, defaultValue = "", onChange, name, disabled, className, ...aria }: RadioProps) {
  const auto = useId();
  const [current, setCurrent] = useControllable(value, defaultValue);
  return (
    <div role="radiogroup" aria-label={aria["aria-label"]} className={cx("mji mji-radios", className)}>
      {options.map((o) => (
        <label key={o.value} className={cx("mji-check", (disabled || o.disabled) && "is-disabled")}>
          <input
            type="radio"
            name={name ?? auto}
            value={o.value}
            disabled={disabled || o.disabled}
            checked={current === o.value}
            onChange={() => {
              setCurrent(o.value);
              onChange?.(o.value);
            }}
          />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );
}
