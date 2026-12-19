import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid, className, rows = 4, ...rest },
  ref,
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={invalid ? true : rest["aria-invalid"]}
      className={cx("mji mji-control mji-control--ta", invalid && "is-invalid", className)}
      {...rest}
    />
  );
});
