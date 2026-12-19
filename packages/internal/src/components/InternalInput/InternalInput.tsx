import { useId, type ChangeEventHandler, type FocusEventHandler, type HTMLInputTypeAttribute, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import "../../styles/base.css";

export interface InternalInputProps {
  label?: ReactNode;
  /** input (default), select or textarea. */
  as?: "input" | "select" | "textarea";
  type?: HTMLInputTypeAttribute;
  name?: string;
  id?: string;
  value?: string | number;
  defaultValue?: string | number;
  placeholder?: string;
  disabled?: boolean;
  rows?: number;
  /** Options for as="select". */
  options?: { value: string; label: string }[];
  /** Helper text under the field. */
  hint?: string;
  /** Error text; replaces the hint and marks the field invalid. */
  error?: string;
  /** Render the toolbar search box (icon + borderless input, 280px) instead of a labelled field. */
  search?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>;
  onBlur?: FocusEventHandler<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>;
  "aria-label"?: string;
  className?: string;
}

/** The internal tool's labelled field wrapper: input, select, textarea or search box with hint / error text. */
export function InternalInput(p: InternalInputProps) {
  const auto = useId();
  const id = p.id ?? auto;
  const as = p.as ?? "input";
  const msg = p.error || p.hint;
  if (p.search) {
    return (
      <div className={cx("mji mji-search", p.className)}>
        <Icon name="search" size={20} />
        <input type="search" placeholder={p.placeholder} aria-label={p["aria-label"] ?? (typeof p.label === "string" ? p.label : "Search")} value={p.value} defaultValue={p.defaultValue} onChange={p.onChange as ChangeEventHandler<HTMLInputElement>} />
      </div>
    );
  }
  const common = {
    id, name: p.name, placeholder: p.placeholder, disabled: p.disabled, value: p.value, defaultValue: p.defaultValue,
    "aria-invalid": p.error ? true : undefined, "aria-describedby": msg ? `${id}-msg` : undefined,
  };
  let ctl: ReactNode;
  if (as === "select") {
    ctl = (
      <select className="mji-control mji-control--h" {...common} onChange={p.onChange as ChangeEventHandler<HTMLSelectElement>} onBlur={p.onBlur as FocusEventHandler<HTMLSelectElement>}>
        {(p.options ?? []).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    );
  } else if (as === "textarea") {
    ctl = <textarea className="mji-control mji-control--ta" rows={p.rows} {...common} onChange={p.onChange as ChangeEventHandler<HTMLTextAreaElement>} onBlur={p.onBlur as FocusEventHandler<HTMLTextAreaElement>} />;
  } else {
    ctl = <input type={p.type ?? "text"} className="mji-control mji-control--h" {...common} onChange={p.onChange as ChangeEventHandler<HTMLInputElement>} onBlur={p.onBlur as FocusEventHandler<HTMLInputElement>} />;
  }
  return (
    <div className={cx("mji mji-field", p.className)}>
      {p.label ? <label htmlFor={id} className="mji-field__label">{p.label}</label> : null}
      {ctl}
      {msg ? <small id={`${id}-msg`} className={cx("mji-field__msg", p.error && "mji-field__msg--err")}>{msg}</small> : null}
    </div>
  );
}
