import { forwardRef, type TextareaHTMLAttributes } from "react";
import "../../styles/base.css";
import "./Textarea.css";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  invalid?: boolean;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid, className, rows = 4, ...rest },
  ref,
) {
  const cls = ["mjs-input", "mjs-input--area", invalid && "is-invalid", className].filter(Boolean).join(" ");
  return <textarea ref={ref} rows={rows} aria-invalid={invalid || undefined} className={cls} {...rest} />;
});
