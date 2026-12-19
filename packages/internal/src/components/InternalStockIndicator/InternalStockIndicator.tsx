import { cx } from "../../lib/cx";
import { InternalBadge } from "../InternalBadge/InternalBadge";
import "../../styles/base.css";
import "./InternalStockIndicator.css";

export interface InternalStockIndicatorProps {
  inStock: number;
  reserved: number;
  /** Available below this number shows a "Low" badge. */
  reorderLevel: number;
  align?: "start" | "end";
  className?: string;
}

/** The "Available" cell of an inventory table: available count, Low / Out flag and the in-stock / reserved breakdown. */
export function InternalStockIndicator({ inStock, reserved, reorderLevel, align = "end", className }: InternalStockIndicatorProps) {
  const avail = inStock - reserved;
  const flag = avail <= 0 ? "Out" : avail < reorderLevel ? "Low" : null;
  return (
    <span className={cx("mji mji-stock", align === "start" && "mji-stock--start", className)}>
      <span className="mji-stock__main">
        {flag ? <InternalBadge variant={flag === "Out" ? "danger" : "warning"}>{flag}</InternalBadge> : null}
        <strong className="mji-tab">{avail}</strong>
      </span>
      <span className="mji-stock__sub">
        {inStock} in stock, {reserved} reserved
      </span>
    </span>
  );
}
