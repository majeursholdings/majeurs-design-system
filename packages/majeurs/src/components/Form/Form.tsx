"use client";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import "../../styles/base.css";
import "./Form.css";
import { Button } from "../Button/Button";

export type FormFieldOption = { value: string; label: string };

export type FormField = {
  name: string;
  type?: "text" | "email" | "tel" | "password" | "number" | "textarea" | "select" | "checkbox";
  label?: ReactNode;
  placeholder?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  rows?: number;
  options?: FormFieldOption[];
  className?: string;
};

export type FormValues = Record<string, string | boolean | undefined>;

export type FormProps = {
  fields: FormField[];
  title?: string;
  description?: string;
  submitLabel?: string;
  isLoading?: boolean;
  hideRequiredMarks?: boolean;
  /** Pairs of field names rendered side by side: [["first_name","last_name"]]. */
  rowPairs?: [string, string][];
  /** Called with the values once validation (required, email format) passes. */
  onSubmit?: (values: FormValues) => void;
  className?: string;
};

type FieldViewProps = {
  field: FormField;
  uid: string;
  value: string | boolean | undefined;
  error?: string;
  hideRequiredMarks?: boolean;
  onChange: (name: string, v: string | boolean) => void;
};

function FieldView({ field: f, uid, value, error, hideRequiredMarks, onChange }: FieldViewProps) {
  const id = `${uid}-${f.name}`;
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  const describedBy = error ? errId : f.description ? hintId : undefined;
  const err = error ? (
    <span id={errId} className="mjs-field__err" role="alert">
      ⚠ {error}
    </span>
  ) : null;

  if (f.type === "checkbox") {
    return (
      <div className="mjs-field">
        <label className="mjs-check" htmlFor={id}>
          <input
            type="checkbox"
            id={id}
            name={f.name}
            checked={!!value}
            disabled={f.disabled}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            onChange={(e) => onChange(f.name, e.target.checked)}
          />
          {f.label}
        </label>
        {err}
      </div>
    );
  }

  const common = {
    id,
    name: f.name,
    className: ["mjs-input", error && "is-invalid"].filter(Boolean).join(" "),
    disabled: f.disabled,
    "aria-invalid": !!error,
    "aria-describedby": describedBy,
    "aria-required": f.required || undefined,
  };
  const str = typeof value === "string" ? value : "";
  let ctl: ReactNode;
  if (f.type === "textarea") {
    ctl = <textarea {...common} rows={f.rows ?? 4} placeholder={f.placeholder} value={str} onChange={(e) => onChange(f.name, e.target.value)} />;
  } else if (f.type === "select") {
    ctl = (
      <select {...common} value={str} onChange={(e) => onChange(f.name, e.target.value)}>
        <option value="">{f.placeholder || "Select"}</option>
        {(f.options ?? []).map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    );
  } else {
    ctl = <input {...common} type={f.type ?? "text"} placeholder={f.placeholder} value={str} onChange={(e) => onChange(f.name, e.target.value)} />;
  }
  return (
    <div className={["mjs-field", f.className].filter(Boolean).join(" ")}>
      {f.label ? (
        <label htmlFor={id} className="mjs-field__label">
          {f.label}
          {f.required && !hideRequiredMarks ? (
            <span className="mjs-field__req" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}
      {ctl}
      {f.description && !error ? (
        <span id={hintId} className="mjs-field__hint">
          {f.description}
        </span>
      ) : null}
      {err}
    </div>
  );
}

/** Config-driven form with required/email validation and a full-width submit button. */
export function Form({ fields, title, description, submitLabel = "Submit", isLoading, hideRequiredMarks, rowPairs = [], onSubmit, className }: FormProps) {
  const uid = useId();
  const [vals, setVals] = useState<FormValues>({});
  const [errs, setErrs] = useState<Record<string, string>>({});

  function set(name: string, v: string | boolean) {
    setVals((p) => ({ ...p, [name]: v }));
    if (errs[name]) {
      setErrs((p) => {
        const c = { ...p };
        delete c[name];
        return c;
      });
    }
  }

  function submit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const er: Record<string, string> = {};
    for (const f of fields) {
      const v = vals[f.name];
      if (f.required && !v) er[f.name] = `${typeof f.label === "string" ? f.label : "This field"} is required`;
      else if (f.type === "email" && typeof v === "string" && v && !/^\S+@\S+\.\S+$/.test(v)) er[f.name] = "Enter a valid email address";
    }
    setErrs(er);
    if (!Object.keys(er).length) onSubmit?.(vals);
  }

  const byName = new Map(fields.map((f) => [f.name, f]));
  const second = new Set(rowPairs.map((p) => p[1]));
  const view = (f: FormField) => (
    <FieldView key={f.name} field={f} uid={uid} value={vals[f.name]} error={errs[f.name]} hideRequiredMarks={hideRequiredMarks} onChange={set} />
  );

  return (
    <form className={["mjs-form", className].filter(Boolean).join(" ")} onSubmit={submit} noValidate>
      {title ? <h4 className="mjs-form__title">{title}</h4> : null}
      {description ? <p className="mjs-form__desc">{description}</p> : null}
      {fields.map((f) => {
        if (second.has(f.name)) return null;
        const pair = rowPairs.find((p) => p[0] === f.name);
        const other = pair ? byName.get(pair[1]) : undefined;
        return pair && other ? (
          <div key={f.name} className="mjs-form__pair">
            {view(f)}
            {view(other)}
          </div>
        ) : (
          view(f)
        );
      })}
      <Button type="submit" block disabled={isLoading}>
        {submitLabel}
      </Button>
    </form>
  );
}
