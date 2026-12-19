"use client";
import { useId, useState, type FormEvent } from "react";
import "../../styles/base.css";
import "./InnerCircleSignup.css";
import { Button } from "../Button/Button";

export type InnerCircleValues = { first_name?: string; last_name?: string; email?: string; phone?: string };

export type InnerCircleSignupProps = {
  kicker?: string;
  title?: string;
  text?: string;
  onSubmit?: (values: InnerCircleValues) => void;
  className?: string;
};

/** Centred newsletter block: kicker, display heading, intro and a four-field sign-up form. */
export function InnerCircleSignup({
  kicker = "Be the first to know",
  title = "Join the Inner Circle to be the first to grab our new and rarest collection",
  text = "We offer premium first-look opportunities to our inner circle members for our latest products and services. Just tell us where to send it when they drop!",
  onSubmit,
  className,
}: InnerCircleSignupProps) {
  const uid = useId();
  const [vals, setVals] = useState<InnerCircleValues>({});
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  function submit(ev: FormEvent) {
    ev.preventDefault();
    const er: Record<string, string> = {};
    if (!vals.first_name) er.first_name = "First name is required";
    if (!vals.last_name) er.last_name = "Last name is required";
    if (!vals.email || !/^\S+@\S+\.\S+$/.test(vals.email)) er.email = "Enter a valid email address";
    setErrs(er);
    if (!Object.keys(er).length) {
      setDone(true);
      onSubmit?.(vals);
    }
  }

  const fld = (name: keyof InnerCircleValues, type: string, ph: string) => (
    <div className="mjs-ic__f">
      <input
        type={type}
        name={name}
        placeholder={ph}
        aria-label={ph}
        aria-invalid={!!errs[name]}
        aria-describedby={errs[name] ? `${uid}-${name}` : undefined}
        value={vals[name] ?? ""}
        onChange={(e) => setVals({ ...vals, [name]: e.target.value })}
        className={["mjs-input", "mjs-ic__input", errs[name] && "is-invalid"].filter(Boolean).join(" ")}
      />
      {errs[name] ? (
        <span id={`${uid}-${name}`} className="mjs-field__err" role="alert">
          ⚠ {errs[name]}
        </span>
      ) : null}
    </div>
  );

  return (
    <section className={["mjs-ic", className].filter(Boolean).join(" ")}>
      <div className="mjs-ic__in">
        <p className="mjs-ic__kicker">{kicker}</p>
        <h2 className="mjs-ic__title">{title}</h2>
        <p className="mjs-ic__text">{text}</p>
        {done ? (
          <p className="mjs-ic__done" role="status">
            Thank you. You are on the list.
          </p>
        ) : (
          <form className="mjs-ic__form" onSubmit={submit} noValidate>
            <div className="mjs-ic__pair">
              {fld("first_name", "text", "First Name")}
              {fld("last_name", "text", "Last Name")}
            </div>
            {fld("email", "email", "Enter Email Address")}
            {fld("phone", "tel", "Phone number (optional)")}
            <Button type="submit" block>
              Sign up
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
