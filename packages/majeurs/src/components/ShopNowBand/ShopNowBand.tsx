import "../../styles/base.css";
import "./ShopNowBand.css";
import { CtaLink } from "../CtaLink/CtaLink";

export type ShopNowBandProps = {
  /** One paragraph or several. */
  text: string | string[];
  href?: string;
  ctaLabel?: string;
  /** Text on the framed sign. Default "Shop Now". */
  sign?: string;
  /** CSS background for the showroom photo. */
  photo?: string;
  /** CSS background for the wood strip. */
  background?: string;
  className?: string;
};

/** Closing band: wood-grain strip with the showroom photo set into it, a framed sign, brand text and a button. */
export function ShopNowBand({ text, href = "#", ctaLabel, sign = "Shop Now", photo, background, className }: ShopNowBandProps) {
  const paras = typeof text === "string" ? [text] : text;
  return (
    <section className={["mjs-band", className].filter(Boolean).join(" ")}>
      <div className="mjs-band__top">
        <div className="mjs-band__wood" style={background ? { background } : undefined} />
        <a href={href} className="mjs-band__photo" style={photo ? { background: photo } : undefined}>
          <span className="mjs-band__sign">{sign}</span>
        </a>
      </div>
      <div className="mjs-band__copy">
        {paras.map((t) => (
          <p key={t}>{t}</p>
        ))}
        {ctaLabel ? <CtaLink variant="primary" label={ctaLabel} href={href} /> : null}
      </div>
    </section>
  );
}
