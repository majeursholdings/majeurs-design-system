import type { ReactNode } from "react";
import "../../styles/base.css";
import "./CartSummary.css";
import { CtaLink } from "../CtaLink/CtaLink";
import { CouponForm } from "./CouponForm";

export type CartCoupon = { code: string; discount: string };
export type CartTotals = {
  /** Number of items in the cart. */
  count: number;
  /** Preformatted amounts, e.g. "₦3,371,178.93". */
  subtotal: string;
  coupons?: CartCoupon[];
  /** Shown instead of "Calculated at checkout" when known. */
  shipping?: string | null;
  total: string;
};
export type CartAssurance = { icon?: ReactNode; title: string; text: string; linkLabel?: string; href?: string };

export type CartSummaryProps = {
  cart: CartTotals;
  onApplyCoupon?: (code: string) => void;
  onRemoveCoupon?: (code: string) => void;
  checkoutHref?: string;
  whatsappHref?: string;
  /** Replace the default assurances list (made to order, delivery, warranty, returns). */
  assurances?: CartAssurance[];
  helpPhone?: string;
  helpEmail?: string;
  className?: string;
};

const P = {
  hammer: '<path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
};
const Ic = ({ d, size, sw, cls }: { d: string; size: number; sw: number; cls?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cls} dangerouslySetInnerHTML={{ __html: d }} />
);

const DEFAULT_ASSURANCES: CartAssurance[] = [
  { icon: <Ic d={P.hammer} size={20} sw={1.5} cls="mjs-cs__aic" />, title: "Made to order", text: "Every piece is made for you in our Lagos workshop. Production takes 4 to 6 weeks per product.", linkLabel: "FAQs" },
  { icon: <Ic d={P.truck} size={20} sw={1.5} cls="mjs-cs__aic" />, title: "Door-to-door delivery", text: "To Nigeria, other African countries, the UK, Europe and the USA. International orders travel in protective crates.", linkLabel: "Shipping policy" },
  { icon: <Ic d={P.shield} size={20} sw={1.5} cls="mjs-cs__aic" />, title: "12-month warranty", text: "Covers manufacturing faults, materials and workmanship from the day of delivery.", linkLabel: "Warranty policy" },
  { icon: <Ic d={P.rotate} size={20} sw={1.5} cls="mjs-cs__aic" />, title: "30-day returns", text: "On unused pieces in their original condition. Made-to-order pieces can be exchanged or credited.", linkLabel: "Returns policy" },
];

/** Cart page sidebar: beige order summary (totals, coupon, checkout, WhatsApp) then the order assurances. Stateless: totals come from `cart`. */
export function CartSummary({ cart, onApplyCoupon, onRemoveCoupon, checkoutHref = "#", whatsappHref = "#", assurances = DEFAULT_ASSURANCES, helpPhone = "+234 800 000 0000", helpEmail = "orders@majeurs.com", className }: CartSummaryProps) {
  const coupons = cart.coupons ?? [];
  return (
    <aside aria-labelledby="mjs-cs-title" className={["mjs-cs", className].filter(Boolean).join(" ")}>
      <div className="mjs-cs__box">
        <h2 id="mjs-cs-title" className="mjs-cs__h">
          Order summary
        </h2>
        <dl className="mjs-cs__dl">
          <div>
            <dt>Subtotal ({cart.count} {cart.count === 1 ? "item" : "items"})</dt>
            <dd>{cart.subtotal}</dd>
          </div>
          {coupons.map((cp) => (
            <div key={cp.code} className="mjs-cs__cp">
              <dt>
                <span>
                  Coupon: <span className="mjs-up">{cp.code}</span>
                </span>
                <button type="button" className="mjs-link-sm" onClick={() => onRemoveCoupon?.(cp.code)}>
                  Remove
                </button>
              </dt>
              <dd>−{cp.discount}</dd>
            </div>
          ))}
          <div>
            <dt>Shipping</dt>
            <dd className="mjs-right">{cart.shipping || "Calculated at checkout"}</dd>
          </div>
          <div className="mjs-cs__total">
            <dt>Total</dt>
            <dd>{cart.total}</dd>
          </div>
        </dl>
        <CouponForm id="mjs-cs-coupon" onApply={onApplyCoupon} />
        <CtaLink variant="primary" block arrow href={checkoutHref} label="Proceed to checkout" />
        <CtaLink variant="whatsapp" block href={whatsappHref} icon={<Ic d={P.chat} size={20} sw={1.75} />} label="Order via WhatsApp" />
      </div>
      <ul className="mjs-cs__assure">
        {assurances.map((a) => (
          <li key={a.title}>
            {a.icon}
            <div>
              <p className="mjs-cs__at">{a.title}</p>
              <p className="mjs-cs__ax">
                {a.text}{" "}
                {a.linkLabel ? (
                  <a href={a.href ?? "#"} className="mjs-link">
                    {a.linkLabel}
                  </a>
                ) : null}
              </p>
            </div>
          </li>
        ))}
        <li>
          <Ic d={P.phone} size={20} sw={1.5} cls="mjs-cs__aic" />
          <div>
            <p className="mjs-cs__at">Need help with your order?</p>
            <p className="mjs-cs__ax">
              Call{" "}
              <a href={`tel:${helpPhone.replace(/\s/g, "")}`} className="mjs-link">
                {helpPhone}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${helpEmail}`} className="mjs-link">
                {helpEmail}
              </a>
              .
            </p>
          </div>
        </li>
      </ul>
    </aside>
  );
}
