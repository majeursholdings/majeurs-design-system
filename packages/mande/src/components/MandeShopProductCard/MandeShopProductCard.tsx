"use client";

import { useState } from "react";
import { cx } from "../../lib/cx";
import { mjmKobo } from "../../lib/format";
import { MjmIcon } from "../../lib/icons";
import "../../styles/base.css";
import "./MandeShopProductCard.css";

export type MandeShopProductCardProps = {
  title: string;
  seller?: string;
  /** Image URL; a placeholder icon shows when omitted. */
  image?: string;
  href?: string;
  /** Price in kobo. */
  priceKobo: number;
  /** Upper price in kobo; when above priceKobo the card shows "From" and "Choose options". */
  priceMaxKobo?: number | null;
  /** 0 = sold out, null = made to order, undefined/number = in stock. */
  stock?: number | null;
  rating?: { average: number; count: number };
  inCart?: boolean;
  wishlisted?: boolean;
  onAddToCart?: () => void;
  onToggleWishlist?: (saved: boolean) => void;
  className?: string;
};

/** A product tile for shop listings: square image with wishlist heart, title, seller, rating, price and an add-to-cart button. */
export function MandeShopProductCard({
  title,
  seller,
  image,
  href = "#",
  priceKobo,
  priceMaxKobo,
  stock,
  rating,
  inCart: inCartProp = false,
  wishlisted = false,
  onAddToCart,
  onToggleWishlist,
  className,
}: MandeShopProductCardProps) {
  const [inCart, setInCart] = useState(inCartProp);
  const [saved, setSaved] = useState(wishlisted);
  const soldOut = stock === 0;
  const mto = stock === null;
  const range = priceMaxKobo != null && priceMaxKobo > priceKobo;

  let btn;
  if (range) {
    btn = soldOut ? (
      <button type="button" disabled className="mjm-pc__btn mjm-pc__btn--sold">
        Sold out
      </button>
    ) : (
      <a href={href} className="mjm-pc__btn mjm-pc__btn--outline">
        Choose options
      </a>
    );
  } else {
    btn = (
      <button
        type="button"
        disabled={soldOut}
        onClick={() => {
          setInCart(true);
          onAddToCart?.();
        }}
        className={cx("mjm-pc__btn", inCart ? "mjm-pc__btn--outline" : "mjm-pc__btn--solid", soldOut && "mjm-pc__btn--sold")}
      >
        {soldOut ? null : <MjmIcon name={inCart ? "check" : "cart"} size={16} />}
        {soldOut ? "Sold out" : inCart ? "In cart (1), add one" : "Add to cart"}
      </button>
    );
  }

  return (
    <article className={cx("mjm mjm-pc", className)}>
      <div className="mjm-pc__media" style={image ? { backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
        {image ? null : (
          <span className="mjm-pc__noimg">
            <MjmIcon name="noimg" size={32} />
          </span>
        )}
        <button
          type="button"
          className={cx("mjm-pc__heart", saved && "is-saved")}
          aria-pressed={saved}
          aria-label={`${saved ? "Remove" : "Save"} ${title} ${saved ? "from" : "to"} your wishlist`}
          onClick={() => {
            setSaved(!saved);
            onToggleWishlist?.(!saved);
          }}
        >
          <MjmIcon name="heart" size={18} />
        </button>
        {soldOut || mto ? <span className="mjm-pc__flag">{soldOut ? "Sold out" : "Made to order"}</span> : null}
      </div>
      <div className="mjm-pc__body">
        <h3 className="mjm-pc__title">
          <a href={href}>{title}</a>
        </h3>
        {seller ? <p className="mjm-pc__seller">{seller}</p> : null}
        {rating && rating.count > 0 ? (
          <p className="mjm-pc__rating">
            <MjmIcon name="star" size={14} className="mjm-pc__star" />
            <span>
              {rating.average.toFixed(1)}
              <span className="mjm-sr"> out of 5</span>
            </span>
            <span className="mjm-pc__count">{`(${rating.count} ${rating.count === 1 ? "review" : "reviews"})`}</span>
          </p>
        ) : null}
        <p className="mjm-pc__price">
          {range ? <span>From </span> : null}
          {mjmKobo(priceKobo)}
        </p>
        {btn}
      </div>
    </article>
  );
}
