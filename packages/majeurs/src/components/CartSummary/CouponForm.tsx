"use client";
import { useId, useState } from "react";
import "./CouponForm.css";

export type CouponFormProps = {
  onApply?: (code: string) => void;
  id?: string;
};

/** "Have a coupon?" field with an Apply button. Shared by CartSummary and OrderSummary. */
export function CouponForm({ onApply, id }: CouponFormProps) {
  const auto = useId();
  const fid = id ?? auto;
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  return (
    <form
      className="mjs-cp"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!code.trim()) {
          setErr("Please enter a coupon code");
          return;
        }
        setErr("");
        onApply?.(code.trim());
        setCode("");
      }}
    >
      <label htmlFor={fid} className="mjs-cp__l">
        Have a coupon?
      </label>
      <div className="mjs-cp__row">
        <input id={fid} type="text" autoComplete="off" placeholder="Coupon code" aria-invalid={err ? true : undefined} aria-describedby={err ? `${fid}-err` : undefined} value={code} onChange={(e) => setCode(e.target.value)} className="mjs-cp__in" />
        <button type="submit" className="mjs-cp__btn">
          Apply
        </button>
      </div>
      {err ? (
        <p id={`${fid}-err`} className="mjs-cp__err" role="alert">
          {err}
        </p>
      ) : null}
    </form>
  );
}
