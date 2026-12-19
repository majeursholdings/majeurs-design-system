import { cx } from "../../lib/cx";
import { MjmIcon } from "../../lib/icons";
import "../../styles/base.css";
import "./MandeCartLink.css";

export type MandeCartLinkProps = {
  /** Items in this browser's cart. */
  count?: number;
  href?: string;
  className?: string;
};

/** The header's cart icon link with a count badge. Designed for the dark green shop header. */
export function MandeCartLink({ count = 0, href = "/cart", className }: MandeCartLinkProps) {
  return (
    <a href={href} className={cx("mjm mjm-shopicon", className)} aria-label={count ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart"}>
      <MjmIcon name="cart" size={20} />
      {count > 0 ? (
        <span className="mjm-shopicon__count" aria-hidden="true">
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </a>
  );
}
