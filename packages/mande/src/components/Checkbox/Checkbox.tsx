import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./Checkbox.css";

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "children"> & {
  /** Inline label. */
  label: ReactNode;
};

/** Checkbox with an inline label, green accent. Controlled (`checked`) or uncontrolled (`defaultChecked`). `className` applies to the label. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ label, className, disabled, ...rest }, ref) {
  return (
    <label className={cx("mjm-check", disabled && "is-disabled", className)}>
      <input ref={ref} type="checkbox" disabled={disabled} {...rest} />
      <span>{label}</span>
    </label>
  );
});
