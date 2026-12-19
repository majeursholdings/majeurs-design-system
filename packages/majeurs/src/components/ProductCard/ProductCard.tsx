import type { ReactNode } from "react";
import "./ProductCard.css";

export type ProductCardImage = { src?: string; color?: string };

export type ProductCardProps = {
  name: string;
  /** Preformatted price in the shopper's currency, e.g. "₦611,178.93". */
  price: ReactNode;
  href?: string;
  category?: string;
  /** First image shows at rest, second fades in on hover. Use `src` or a CSS `color`/gradient. */
  images?: ProductCardImage[];
  /** true shows "Add to Cart", false shows "Select Options". */
  purchasable?: boolean;
  onWishlist?: () => void;
  className?: string;
};

function Layer({ img, cls }: { img?: ProductCardImage; cls: string }) {
  if (!img) return null;
  const style = img.src ? { backgroundImage: `url(${img.src})` } : { background: img.color || "var(--sand)" };
  return <div className={`mjs-card__img ${cls}`} style={style} />;
}

export function ProductCard({ name, price, href = "#", category, images = [], purchasable, onWishlist, className }: ProductCardProps) {
  return (
    <article className={["mjs-card", className].filter(Boolean).join(" ")}>
      <div className="mjs-card__media">
        <Layer img={images[0]} cls="mjs-card__img--a" />
        <Layer img={images[1]} cls="mjs-card__img--b" />
        <button type="button" className="mjs-card__wish" aria-label={`Add ${name} to wishlist`} onClick={onWishlist}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </button>
        <a href={href} className="mjs-card__bar">
          {purchasable ? "Add to Cart" : "Select Options"}
        </a>
      </div>
      {category ? <p className="mjs-card__cat">{category}</p> : null}
      <h3 className="mjs-card__name">
        <a href={href}>{name}</a>
      </h3>
      <p className="mjs-card__price">{price}</p>
    </article>
  );
}
