"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import { Button } from "../Button/Button";
import "../../styles/base.css";
import "./Form.css";

export type FormFieldType = "text" | "email" | "password" | "tel" | "number" | "textarea" | "select" | "checkbox";

export type FormField = {
  name: string;
  type?: FormFieldType;
  label?: ReactNode;
  placeholder?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  rows?: number;
  options?: Array<{ value: string; label: string }>;
  className?: string;
};

export type FormValues = Record<string, string | boolean>;

export type FormProps = {
  fields: FormField[];
  onSubmit?: (values: FormValues) => void;
  title?: ReactNode;
  description?: ReactNode;
  submitLabel?: string;
  isLoading?: boolean;
  /** Pairs of field names rendered side by side: [["firstName", "lastName"]]. */
  rowPairs?: Array<[string, string]>;
  hideRequiredMarks?: boolean;
  className?: string;
};

type FieldViewProps = {
  field: FormField;
  formId: string;
  value: string | boolean | undefined;
  error?: string;
  hideRequiredMarks?: boolean;
  onChange: (name: string, value: string | boolean) => void;
};

function FieldView({ field: f, formId, value, error, hideRequiredMarks, onChange }: FieldViewProps) {
  const id = `${formId}-${f.name}`;
  const hintId = `${id}-hint`;
  const errId = `${id}-err`;
  const describedBy = error ? errId : f.description ? hintId : undefined;
  const err = error ? (
    <span id={errId} className="mjm-field__err" role="alert">
      <span aria-hidden="true">⚠ </span>
      {error}
    </span>
  ) : null;

  if (f.type === "checkbox") {
    return (
      <div className="mjm-field">
        <label className="mjm-check" htmlFor={id}>
          <input
            type="checkbox"
            id={id}
            name={f.name}
            checked={!!value}
            disabled={f.disabled}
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
    className: cx("mjm-input", error && "is-invalid"),
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    "aria-required": f.required || undefined,
    disabled: f.disabled,
  } as const;
  const str = typeof value === "string" ? value : "";

  let control: ReactNode;
  if (f.type === "textarea") {
    control = <textarea rows={f.rows ?? 4} placeholder={f.placeholder} value={str} onChange={(e) => onChange(f.name, e.target.value)} {...common} />;
  } else if (f.type === "select") {
    control = (
      <select value={str} onChange={(e) => onChange(f.name, e.target.value)} {...common}>
        <option value="">{f.placeholder || "Select"}</option>
        {(f.options ?? []).map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    );
  } else {
    control = <input type={f.type ?? "text"} placeholder={f.placeholder} value={str} onChange={(e) => onChange(f.name, e.target.value)} {...common} />;
  }

  return (
    <div className={cx("mjm-field", f.className)}>
      {f.label ? (
        <label htmlFor={id} className="mjm-field__label">
          {f.label}
          {f.required && !hideRequiredMarks ? (
            <span className="mjm-field__req" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}
      {control}
      {f.description && !error ? (
        <span id={hintId} className="mjm-field__hint">
          {f.description}
        </span>
      ) : null}
      {err}
    </div>
  );
}

/** Schema-driven form: renders fields, validates required and email values on submit, and calls `onSubmit(values)`. */
export function Form({ fields, onSubmit, title, description, submitLabel = "Submit", isLoading, rowPairs = [], hideRequiredMarks, className }: FormProps) {
  const formId = useId();
  const [values, setValues] = useState<FormValues>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  function set(name: string, v: string | boolean) {
    setValues((prev) => ({ ...prev, [name]: v }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  function submit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const er: Record<string, string> = {};
    for (const f of fields) {
      const v = values[f.name];
      if (f.required && !v) er[f.name] = (typeof f.label === "string" ? f.label : "This field") + " is required";
      else if (f.type === "email" && typeof v === "string" && v && !/^\S+@\S+\.\S+$/.test(v)) er[f.name] = "Enter a valid email address";
    }
    setErrors(er);
    if (!Object.keys(er).length) onSubmit?.(values);
  }

  const byName = new Map(fields.map((f) => [f.name, f]));
  const paired = new Set(rowPairs.map((p) => p[1]));
  const view = (f: FormField) => (
    <FieldView key={f.name} field={f} formId={formId} value={values[f.name]} error={errors[f.name]} hideRequiredMarks={hideRequiredMarks} onChange={set} />
  );

  const items: ReactNode[] = [];
  for (const f of fields) {
    if (paired.has(f.name)) continue;
    const pr = rowPairs.find((x) => x[0] === f.name);
    const second = pr ? byName.get(pr[1]) : undefined;
    items.push(
      second ? (
        <div key={f.name} className="mjm-form__pair">
          {view(f)}
          {view(second)}
        </div>
      ) : (
        view(f)
      ),
    );
  }

  return (
    <form className={cx("mjm-form", className)} onSubmit={submit} noValidate>
      {title ? <h4 className="mjm-form__title">{title}</h4> : null}
      {description ? <p className="mjm-form__desc">{description}</p> : null}
      {items}
      <Button type="submit" block disabled={isLoading}>
        {submitLabel}
      </Button>
    </form>
  );
}
