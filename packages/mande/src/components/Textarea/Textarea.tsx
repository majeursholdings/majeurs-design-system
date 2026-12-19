import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./Textarea.css";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  invalid?: boolean;
};

/** Multi-line text field sharing the Input border, focus and invalid treatment. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ invalid, className, rows = 4, ...rest }, ref) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={invalid ? true : rest["aria-invalid"]}
      className={cx("mjm-input", "mjm-textarea", invalid && "is-invalid", className)}
      {...rest}
    />
  );
});
