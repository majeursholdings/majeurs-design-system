import "../../styles/base.css";
import "./OrderSummary.css";
import { CouponForm } from "../CartSummary/CouponForm";

export type OrderItem = { key: string; name: string; options?: string[]; quantity: number; /** Preformatted line total. */ lineTotal: string; image?: string };
export type OrderRow = { label: string; value: string };

export type OrderSummaryProps = {
  items: OrderItem[];
  /** Totals rows above the bold total, e.g. Subtotal, Shipping, VAT. */
  rows: OrderRow[];
  total: string;
  /** Currency code shown beside the total. Default "NGN". */
  currency?: string;
  onApplyCoupon?: (code: string) => void;
  /** Hide the coupon field. */
  hideCoupon?: boolean;
  className?: string;
};

/** Checkout item list with quantity badges, coupon field and a totals list ending in a bold total with currency code. */
export function OrderSummary({ items, rows, total, currency = "NGN", onApplyCoupon, hideCoupon, className }: OrderSummaryProps) {
  return (
    <div className={["mjs-os", className].filter(Boolean).join(" ")}>
      <ul aria-label="Items in your order" className="mjs-os__items">
        {items.map((it) => (
          <li key={it.key} className="mjs-os__item">
            <div className="mjs-os__thumb" style={it.image ? { background: it.image } : undefined}>
              <span className="mjs-os__qty" aria-label={`Quantity ${it.quantity}`}>
                {it.quantity}
              </span>
            </div>
            <div className="mjs-os__info">
              <p className="mjs-os__name">{it.name}</p>
              {(it.options ?? []).map((o) => (
                <p key={o} className="mjs-os__opt">
                  {o}
                </p>
              ))}
            </div>
            <p className="mjs-os__lt">{it.lineTotal}</p>
          </li>
        ))}
      </ul>
      {hideCoupon ? null : <CouponForm id="mjs-os-coupon" onApply={onApplyCoupon} />}
      <dl className="mjs-os__dl">
        {rows.map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
        <div className="mjs-os__total">
          <dt>Total</dt>
          <dd>
            <span className="mjs-os__cur">{currency}</span>
            {total}
          </dd>
        </div>
      </dl>
    </div>
  );
}
