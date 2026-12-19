"use client";
import { cx, naira, useControllable } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import { InternalCard } from "../InternalCard/InternalCard";
import "../../styles/base.css";
import "./InternalQuoteLineItem.css";

export interface QuotePart {
  name: string;
  spec?: string;
  /** Quantity per one unit of the item. */
  qty: number;
  unitCost: number;
}

export interface InternalQuoteLineItemProps {
  name: string;
  category?: string;
  description?: string;
  labourHours?: number;
  /** Selling price of one unit (NGN). */
  unitPrice: number;
  /** Cost of one unit (NGN). */
  unitCost: number;
  contingency?: string;
  markup?: string;
  markupCap?: string;
  parts?: QuotePart[];
  qty?: number;
  defaultQty?: number;
  onQtyChange?: (qty: number) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onRemove?: () => void;
  className?: string;
}

function Stepper({ value, min, onChange, decLabel, incLabel }: { value: number; min: number; onChange: (n: number) => void; decLabel: string; incLabel: string }) {
  return (
    <span className="mji-step">
      <button type="button" aria-label={decLabel} disabled={value <= min} className="mji-step__btn" onClick={() => onChange(value - 1)}>
        <Icon name="minus" size={16} />
      </button>
      <span aria-live="polite" className="mji-step__val mji-tab">{value}</span>
      <button type="button" aria-label={incLabel} className="mji-step__btn" onClick={() => onChange(value + 1)}>
        <Icon name="plus" size={16} />
      </button>
    </span>
  );
}

/** One priced item on a quote: quantity stepper, price and cost breakdown, expandable parts table, remove. */
export function InternalQuoteLineItem(p: InternalQuoteLineItemProps) {
  const [qty, setQty] = useControllable(p.qty, p.defaultQty ?? 1);
  const [open, setOpen] = useControllable(p.open, p.defaultOpen ?? false);
  const parts = p.parts ?? [];
  return (
    <InternalCard className={cx("mji-qli", p.className)}>
      <div className="mji-qli__row">
        <button
          type="button"
          aria-expanded={open}
          aria-label={(open ? "Collapse " : "Expand ") + p.name}
          title={(open ? "Collapse " : "Expand ") + p.name}
          className="mji-iconbtn mji-iconbtn--md"
          onClick={() => { setOpen(!open); p.onOpenChange?.(!open); }}
        >
          <span className={cx("mji-qli__chev", !open && "is-shut")}><Icon name="chevD" size={16} /></span>
        </button>
        <div className="mji-qli__title">
          <h2 className="mji-h2">{p.name}</h2>
          <span className="mji-qli__meta">
            {[p.category, p.description].filter(Boolean).join(" · ")} · {parts.length} parts, {p.labourHours ?? 0} production hours
          </span>
        </div>
        <Stepper
          value={qty}
          min={1}
          decLabel={`Decrease ${p.name} quantity`}
          incLabel={`Increase ${p.name} quantity`}
          onChange={(n) => { const v = Math.max(1, n); setQty(v); p.onQtyChange?.(v); }}
        />
        <div className="mji-qli__price">
          <strong className="mji-h3 mji-tab">{naira(p.unitPrice * qty)}</strong>
          <span className="mji-qli__cost">
            Cost {naira(p.unitCost * qty, 0)} incl. {p.contingency ?? "5%"} contingency · markup {p.markup ?? "30%"} (cap {p.markupCap ?? "40%"})
          </span>
        </div>
        <button type="button" aria-label={`Take ${p.name} off the quote`} title="Take off the quote" className="mji-iconbtn mji-iconbtn--md mji-iconbtn--dangerhover" onClick={p.onRemove}>
          <Icon name="trash" size={16} />
        </button>
      </div>
      {open && parts.length ? (
        <div className="mji-lit__wrap">
          <table className="mji-lit">
            <thead>
              <tr>
                <th scope="col">Part</th>
                <th scope="col" className="is-end">Qty</th>
                <th scope="col" className="is-end">Unit cost</th>
                <th scope="col" className="is-end">Total</th>
              </tr>
            </thead>
            <tbody>
              {parts.map((pt) => (
                <tr key={pt.name}>
                  <td>
                    <span className="mji-lit__two">
                      <span className="mji-lit__strong">{pt.name}</span>
                      {pt.spec ? <span className="mji-lit__sub">{pt.spec}</span> : null}
                    </span>
                  </td>
                  <td className="is-end mji-lit__strong mji-tab">{pt.qty * qty}</td>
                  <td className="is-end mji-tab mji-nowrap">{naira(pt.unitCost)}</td>
                  <td className="is-end mji-lit__strong mji-tab mji-nowrap">{naira(pt.unitCost * pt.qty * qty)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </InternalCard>
  );
}
