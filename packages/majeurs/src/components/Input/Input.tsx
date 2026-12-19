import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import "../../styles/base.css";
import "./Input.css";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  /** Marks the field invalid (red border, aria-invalid). */
  invalid?: boolean;
  /** Leading icon shown inside the field. */
  icon?: ReactNode;
};

/** Single-line field, 44px tall, square, 1px sand border. Controlled or uncontrolled via value/defaultValue. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { invalid, icon, className, type = "text", ...rest },
  ref,
) {
  const cls = ["mjs-input", invalid && "is-invalid", icon && "mjs-input--icon", className].filter(Boolean).join(" ");
  const el = <input ref={ref} type={type} aria-invalid={invalid || undefined} className={cls} {...rest} />;
  if (!icon) return el;
  return (
    <span className="mjs-ig">
      <span className="mjs-ig__icon" aria-hidden="true">
        {icon}
      </span>
      {el}
    </span>
  );
});
