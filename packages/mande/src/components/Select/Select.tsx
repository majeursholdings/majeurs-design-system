import { forwardRef, type SelectHTMLAttributes } from "react";
import { cx } from "../../lib/cx";
import { MjmIcon } from "../../lib/icons";
import "../../styles/base.css";
import "./Select.css";

export type SelectOption = { value: string; label: string; disabled?: boolean };

export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> & {
  options: SelectOption[];
  /** Text of the empty first option. */
  placeholder?: string;
  invalid?: boolean;
};

/** Native select with a chevron, styled like Input. `className` applies to the <select>. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select({ options, placeholder = "Select", invalid, className, ...rest }, ref) {
  return (
    <span className="mjm-select">
      <select ref={ref} aria-invalid={invalid ? true : rest["aria-invalid"]} className={cx("mjm-input", invalid && "is-invalid", className)} {...rest}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
      </select>
      <span className="mjm-select__chev" aria-hidden="true">
        <MjmIcon name="down" size={16} />
      </span>
    </span>
  );
});
