import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import "../../styles/base.css";

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: ReactNode;
};

/** Native checkbox with inline label, black accent. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, className, disabled, ...rest },
  ref,
) {
  return (
    <label className={["mjs-check", disabled && "is-disabled", className].filter(Boolean).join(" ")}>
      <input ref={ref} type="checkbox" disabled={disabled} {...rest} />
      <span>{label}</span>
    </label>
  );
});
