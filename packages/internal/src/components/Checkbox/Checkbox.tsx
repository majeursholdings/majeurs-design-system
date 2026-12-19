import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Text shown beside the box (also its accessible name). */
  label: ReactNode;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, className, disabled, ...rest },
  ref,
) {
  return (
    <label className={cx("mji mji-check", disabled && "is-disabled", className)}>
      <input ref={ref} type="checkbox" disabled={disabled} {...rest} />
      <span>{label}</span>
    </label>
  );
});
