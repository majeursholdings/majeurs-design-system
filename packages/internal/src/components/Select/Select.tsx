import { forwardRef, type SelectHTMLAttributes } from "react";
import { cx } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import "../../styles/base.css";
import "./Select.css";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
  /** Adds an empty first option with this label. */
  placeholder?: string;
  invalid?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { options, placeholder, invalid, className, ...rest },
  ref,
) {
  return (
    <span className={cx("mji mji-select", className)}>
      <select
        ref={ref}
        aria-invalid={invalid ? true : rest["aria-invalid"]}
        className={cx("mji-control mji-control--h", invalid && "is-invalid")}
        {...rest}
      >
        {placeholder !== undefined ? <option value="">{placeholder}</option> : null}
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
      </select>
      <span className="mji-select__chev">
        <Icon name="chevD" size={16} />
      </span>
    </span>
  );
});
