import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./Input.css";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Marks the field invalid (red border, aria-invalid). */
  invalid?: boolean;
  /** Leading icon node, e.g. <Icon name="search" />. */
  icon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { invalid, icon, className, type = "text", ...rest },
  ref,
) {
  const el = (
    <input
      ref={ref}
      type={type}
      aria-invalid={invalid ? true : rest["aria-invalid"]}
      className={cx("mji mji-control mji-control--h", icon ? "mji-input--icon" : false, invalid && "is-invalid", icon ? false : className)}
      {...rest}
    />
  );
  if (!icon) return el;
  return (
    <span className={cx("mji mji-ig", className)}>
      <span className="mji-ig__icon" aria-hidden="true">
        {icon}
      </span>
      {el}
    </span>
  );
});
