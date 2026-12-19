import { cx } from "../../lib/cx";
import { MjmIcon } from "../../lib/icons";
import "../../styles/base.css";
import "./MandeAccountMenu.css";

export type MandeCustomer = { firstName?: string; lastName?: string; email?: string };

export type MandeAccountMenuProps = {
  /** The signed-in customer, or null/undefined when signed out. */
  customer?: MandeCustomer | null;
  accountHref?: string;
  signInHref?: string;
  className?: string;
};

/** The header's account link: the signed-in customer's initials in a circle, or a user icon labelled "Sign in". */
export function MandeAccountMenu({ customer, accountHref = "/account", signInHref = "/sign-in", className }: MandeAccountMenuProps) {
  const initials = customer ? ((customer.firstName ?? "").charAt(0) + (customer.lastName ?? "").charAt(0)).toUpperCase() : "";
  return (
    <a
      href={customer ? accountHref : signInHref}
      className={cx("mjm mjm-shopicon", className)}
      aria-label={customer ? `Your account (${customer.firstName || customer.email || "signed in"})` : "Sign in"}
    >
      {customer ? <span className="mjm-shopicon__me">{initials || <MjmIcon name="user" size={16} />}</span> : <MjmIcon name="user" size={20} />}
    </a>
  );
}
