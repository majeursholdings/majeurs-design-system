"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import { Button } from "../Button/Button";
import { Checkbox } from "../Checkbox/Checkbox";
import { Input } from "../Input/Input";
import { Select } from "../Select/Select";
import { Textarea } from "../Textarea/Textarea";
import "../../styles/base.css";
import "./Form.css";

export interface FormField {
  name: string;
  /** text (default), email, password, number, tel, date, textarea, select or checkbox. */
  type?: string;
  label?: ReactNode;
  placeholder?: string;
  description?: string;
  required?: boolean;
  disabled?: boolean;
  rows?: number;
  options?: { value: string; label: string }[];
  className?: string;
}

export type FormValues = Record<string, string | boolean>;

export interface FormProps {
  fields: FormField[];
  title?: ReactNode;
  description?: ReactNode;
  submitLabel?: string;
  /** Pairs of field names laid out side by side, e.g. [["firstName","lastName"]]. */
  rowPairs?: [string, string][];
  defaultValues?: FormValues;
  /** Called with the values once validation passes (required + email format). */
  onSubmit?: (values: FormValues) => void;
  isLoading?: boolean;
  hideRequiredMarks?: boolean;
  className?: string;
}

/** Field-driven form with required / email validation, inline errors and a full-width submit button. */
export function Form({ fields, title, description, submitLabel = "Submit", rowPairs = [], defaultValues = {}, onSubmit, isLoading, hideRequiredMarks, className }: FormProps) {
  const [vals, setVals] = useState<FormValues>(defaultValues);
  const [errs, setErrs] = useState<Record<string, string>>({});

  function set(name: string, v: string | boolean) {
    setVals((s) => ({ ...s, [name]: v }));
    if (errs[name]) setErrs((e) => { const c = { ...e }; delete c[name]; return c; });
  }
  function submit(ev: FormEvent) {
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

  function renderField(f: FormField) {
    const err = errs[f.name];
    const id = `mji-form-${f.name}`;
    const msgId = `${id}-msg`;
    const aria = { id, name: f.name, disabled: f.disabled, invalid: !!err, "aria-describedby": err || f.description ? msgId : undefined };
    const value = vals[f.name];
    let ctl: ReactNode;
    if (f.type === "checkbox") {
      return (
        <div key={f.name} className={cx("mji-field", f.className)}>
          <Checkbox id={id} name={f.name} label={f.label} disabled={f.disabled} checked={!!value} aria-invalid={err ? true : undefined} aria-describedby={err ? msgId : undefined} onChange={(e) => set(f.name, e.target.checked)} />
          {err ? <small id={msgId} className="mji-field__msg mji-field__msg--err" role="alert">{err}</small> : null}
        </div>
      );
    }
    if (f.type === "textarea") ctl = <Textarea {...aria} rows={f.rows} placeholder={f.placeholder} value={(value as string) ?? ""} onChange={(e) => set(f.name, e.target.value)} />;
    else if (f.type === "select") ctl = <Select {...aria} options={f.options ?? []} placeholder={f.placeholder ?? "Select"} value={(value as string) ?? ""} onChange={(e) => set(f.name, e.target.value)} />;
    else ctl = <Input {...aria} type={f.type ?? "text"} placeholder={f.placeholder} value={(value as string) ?? ""} onChange={(e) => set(f.name, e.target.value)} />;
    return (
      <div key={f.name} className={cx("mji-field", f.className)}>
        {f.label ? (
          <label htmlFor={id} className="mji-field__label">
            {f.label}
            {f.required && !hideRequiredMarks ? <span className="mji-field__req" aria-hidden="true">*</span> : null}
          </label>
        ) : null}
        {ctl}
        {err ? <small id={msgId} className="mji-field__msg mji-field__msg--err" role="alert">{err}</small> : f.description ? <small id={msgId} className="mji-field__msg">{f.description}</small> : null}
      </div>
    );
  }

  const byName = new Map(fields.map((f) => [f.name, f]));
  const second = new Set(rowPairs.map((p) => p[1]));
  const items = fields
    .filter((f) => !second.has(f.name))
    .map((f) => {
      const pr = rowPairs.find((x) => x[0] === f.name);
      const other = pr ? byName.get(pr[1]) : undefined;
      return other ? <div key={f.name} className="mji-form__pair">{renderField(f)}{renderField(other)}</div> : renderField(f);
    });

  return (
    <form className={cx("mji mji-form", className)} onSubmit={submit} noValidate>
      {title ? <h2 className="mji-h3">{title}</h2> : null}
      {description ? <p className="mji-form__desc">{description}</p> : null}
      {items}
      <Button type="submit" variant="primary" disabled={isLoading} className="mji-form__submit">{submitLabel}</Button>
    </form>
  );
}
