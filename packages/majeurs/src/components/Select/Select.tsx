import { forwardRef, type SelectHTMLAttributes } from "react";
import "../../styles/base.css";
import "./Select.css";

export type SelectOption = { value: string; label: string; disabled?: boolean };

export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> & {
  options: SelectOption[];
  /** Label of the empty first option. Default "Select". */
  placeholder?: string;
  invalid?: boolean;
};

/** Native select styled like Input, with a chevron. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { options, placeholder = "Select", invalid, className, ...rest },
  ref,
) {
  const cls = ["mjs-input", invalid && "is-invalid", className].filter(Boolean).join(" ");
  return (
    <span className="mjs-select">
      <select ref={ref} aria-invalid={invalid || undefined} className={cls} {...rest}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
      </select>
      <svg className="mjs-select__chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </span>
  );
});
