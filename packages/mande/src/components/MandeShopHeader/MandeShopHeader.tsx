import { cx } from "../../lib/cx";
import { MjmIcon } from "../../lib/icons";
import { Logo } from "../Logo/Logo";
import { MandeAccountMenu, type MandeCustomer } from "../MandeAccountMenu/MandeAccountMenu";
import { MandeCartLink } from "../MandeCartLink/MandeCartLink";
import "../../styles/base.css";
import "./MandeShopHeader.css";

export type MandeShopHeaderProps = {
  cartCount?: number;
  customer?: MandeCustomer | null;
  /** Override any destination; defaults are /, /sellers, /search, /wishlist, /cart, /account, /sign-in. */
  links?: Partial<Record<"home" | "sellers" | "search" | "wishlist" | "cart" | "account" | "signIn", string>>;
  className?: string;
};

/** The shop's top bar on dark green: logo with a "Shop" pill, a Sellers link, and icon links for search, wishlist, cart and account. */
export function MandeShopHeader({ cartCount, customer, links = {}, className }: MandeShopHeaderProps) {
  return (
    <header className={cx("mjm mjm-shophead", className)}>
      <div className="mjm-shophead__in">
        <a href={links.home ?? "/"} aria-label="MANDE Shop, go to the homepage" className="mjm-shophead__logo">
          <Logo format="text" variant="white" size={18} />
          <span className="mjm-shophead__tag">Shop</span>
        </a>
        <nav aria-label="Your shop" className="mjm-shophead__nav">
          <a href={links.sellers ?? "/sellers"} className="mjm-shophead__link">
            Sellers
          </a>
          <a href={links.search ?? "/search"} aria-label="Search the shop" className="mjm-shopicon">
            <MjmIcon name="search" size={20} />
          </a>
          <a href={links.wishlist ?? "/wishlist"} aria-label="Wishlist" className="mjm-shopicon">
            <MjmIcon name="heart" size={20} />
          </a>
          <MandeCartLink count={cartCount} href={links.cart} />
          <MandeAccountMenu customer={customer} accountHref={links.account} signInHref={links.signIn} />
        </nav>
      </div>
    </header>
  );
}
