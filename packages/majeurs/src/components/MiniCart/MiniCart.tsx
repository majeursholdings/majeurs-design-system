"use client";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import "../../styles/base.css";
import "./MiniCart.css";
import { CtaLink } from "../CtaLink/CtaLink";

export type MiniCartItem = { key: string; name: string; options?: string[]; quantity: number; price: number; href?: string; image?: string };

export type MiniCartProps = {
  /** Set false to slide the drawer out. Default true. */
  open?: boolean;
  /** Controlled items. Pair with onItemsChange. */
  items?: MiniCartItem[];
  defaultItems?: MiniCartItem[];
  onItemsChange?: (items: MiniCartItem[]) => void;
  onClose?: () => void;
  /** Format a number as a price. Default naira with 2 decimals. */
  formatPrice?: (n: number) => string;
  checkoutHref?: string;
  cartHref?: string;
  shopHref?: string;
  className?: string;
};

const naira = (n: number) => "₦" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const Ic = ({ size, children }: { size: number; children: React.ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

/** Right-hand cart drawer: item lines with quantity stepper and remove, subtotal, Checkout and View cart, plus an empty state. */
export function MiniCart({ open = true, items, defaultItems = [], onItemsChange, onClose, formatPrice = naira, checkoutHref = "#", cartHref = "#", shopHref = "#", className }: MiniCartProps) {
  const [inner, setInner] = useState(defaultItems);
  const list = items ?? inner;
  const update = (next: MiniCartItem[]) => {
    setInner(next);
    onItemsChange?.(next);
  };
  const reduce = useReducedMotion();
  const count = list.reduce((a, i) => a + i.quantity, 0);
  const sub = list.reduce((a, i) => a + i.quantity * i.price, 0);
  return (
    <MotionConfig reducedMotion="user">
    <AnimatePresence>
    {open ? (
    <motion.aside
      key="cart"
      className={["mjs-mc", className].filter(Boolean).join(" ")}
      role="dialog"
      aria-label="Your cart"
      onKeyDown={(e) => e.key === "Escape" && onClose?.()}
      initial={reduce ? false : { x: "100%", opacity: 0 }}
      animate={{ x: "0%", opacity: 1, transition: { type: "spring", stiffness: 380, damping: 32 } }}
      exit={{ x: "100%", opacity: 0, transition: { duration: 0.2, ease: "easeInOut" } }}
    >
      <div className="mjs-mc__head">
        <h2>Your cart</h2>
        <p>
          {count} {count === 1 ? "item" : "items"}
        </p>
        <button type="button" aria-label="Close" className="mjs-mc__close" onClick={onClose}>
          <Ic size={16}>
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </Ic>
        </button>
      </div>
      {list.length ? (
        <>
          <ul aria-label="Items in your cart" className="mjs-mc__list">
            <AnimatePresence initial={false}>
            {list.map((it) => (
              <motion.li key={it.key} className="mjs-mc__line" layout="position" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeInOut" } }} exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0, transition: { duration: 0.18, ease: "easeInOut" } }}>
                <span className="mjs-mc__thumb" aria-hidden="true" style={it.image ? { background: it.image } : undefined} />
                <div className="mjs-mc__info">
                  <div className="mjs-mc__row">
                    <a href={it.href ?? "#"} className="mjs-mc__name">
                      {it.name}
                    </a>
                    <button type="button" aria-label={`Remove ${it.name}`} className="mjs-mc__rm" onClick={() => update(list.filter((x) => x.key !== it.key))}>
                      <Ic size={16}>
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                      </Ic>
                    </button>
                  </div>
                  {(it.options ?? []).map((o) => (
                    <p key={o} className="mjs-mc__opt">
                      {o}
                    </p>
                  ))}
                  <div className="mjs-mc__row mjs-mc__row--end">
                    <div role="group" aria-label={`Quantity of ${it.name}`} className="mjs-qty">
                      <button type="button" aria-label="Decrease quantity" disabled={it.quantity <= 1} onClick={() => update(list.map((x) => (x.key === it.key ? { ...x, quantity: Math.max(1, x.quantity - 1) } : x)))}>
                        <Ic size={14}>
                          <path d="M5 12h14" />
                        </Ic>
                      </button>
                      <span aria-live="polite">{it.quantity}</span>
                      <button type="button" aria-label="Increase quantity" onClick={() => update(list.map((x) => (x.key === it.key ? { ...x, quantity: x.quantity + 1 } : x)))}>
                        <Ic size={14}>
                          <path d="M5 12h14" />
                          <path d="M12 5v14" />
                        </Ic>
                      </button>
                    </div>
                    <p className="mjs-mc__total">{formatPrice(it.quantity * it.price)}</p>
                  </div>
                </div>
              </motion.li>
            ))}
            </AnimatePresence>
          </ul>
          <div className="mjs-mc__foot">
            <div className="mjs-mc__sub">
              <span>Subtotal</span>
              <span>{formatPrice(sub)}</span>
            </div>
            <p className="mjs-mc__note">Delivery and VAT are worked out at checkout.</p>
            <CtaLink variant="primary" block arrow href={checkoutHref} label="Checkout" />
            <CtaLink variant="outlineInk" block href={cartHref} label="View cart" />
          </div>
        </>
      ) : (
        <div className="mjs-mc__empty">
          <p className="mjs-mc__eh">Your cart is empty</p>
          <p className="mjs-mc__et">Pieces you add will show up here.</p>
          <CtaLink variant="primary" href={shopHref} label="Browse the shop" />
        </div>
      )}
    </motion.aside>
    ) : null}
    </AnimatePresence>
    </MotionConfig>
  );
}
