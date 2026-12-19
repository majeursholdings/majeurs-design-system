import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./Input.css";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  /** Marks the field invalid (red border and ring). */
  invalid?: boolean;
  /** Leading icon inside the field. */
  icon?: ReactNode;
};

/** Single-line text field: 32px tall, 8px radius, green focus ring. `className` applies to the <input>. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ invalid, icon, className, type = "text", ...rest }, ref) {
  const input = (
    <input
      ref={ref}
      type={type}
      aria-invalid={invalid ? true : rest["aria-invalid"]}
      className={cx("mjm-input", invalid && "is-invalid", !!icon && "mjm-input--icon", className)}
      {...rest}
    />
  );
  if (!icon) return input;
  return (
    <span className="mjm-ig">
      <span className="mjm-ig__icon" aria-hidden="true">
        {icon}
      </span>
      {input}
    </span>
  );
});
