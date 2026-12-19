import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./MandeShopFooter.css";

export type MandeFooterLink = { label: string; href?: string };

export type MandeShopFooterProps = {
  description?: string;
  links?: MandeFooterLink[];
  className?: string;
};

const DEFAULT_LINKS: MandeFooterLink[] = [
  { label: "Sellers", href: "/sellers" },
  { label: "mande.com.ng", href: "https://mande.com.ng" },
  { label: "Help and support", href: "/support" },
  { label: "Terms and policies", href: "/legal" },
];

/** The shop footer: a one-line description and four links on dark green. */
export function MandeShopFooter({ description = "MANDE Shop. Furniture from verified Nigerian manufacturers.", links = DEFAULT_LINKS, className }: MandeShopFooterProps) {
  return (
    <footer className={cx("mjm mjm-shopfoot", className)}>
      <div className="mjm-shopfoot__in">
        <p>{description}</p>
        <nav aria-label="Footer">
          {links.map((l) => (
            <a key={l.label} href={l.href ?? "#"}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
