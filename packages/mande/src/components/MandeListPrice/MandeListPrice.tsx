import { cx } from "../../lib/cx";
import { mjmNaira } from "../../lib/format";
import "../../styles/base.css";
import "./MandeListPrice.css";

export type MandeListPriceProps = {
  /** The usual price in naira. */
  listPrice: number;
  /** Discount in percent; nothing renders when 0 or missing. */
  discountPercent?: number;
  className?: string;
};

/** The struck-through usual price shown beside a plan's current price while an offer applies. */
export function MandeListPrice({ listPrice, discountPercent, className }: MandeListPriceProps) {
  if (!discountPercent) return null;
  return (
    <s className={cx("mjm mjm-listprice", className)}>
      <span className="mjm-sr">Usually </span>
      {mjmNaira(listPrice)}
    </s>
  );
}
