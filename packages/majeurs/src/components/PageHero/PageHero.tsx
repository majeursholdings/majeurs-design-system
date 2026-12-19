import type { ReactNode } from "react";
import "../../styles/base.css";
import "./PageHero.css";
import { CtaLink } from "../CtaLink/CtaLink";

export type PageHeroProps = {
  title: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
  /** CSS background for the photo, e.g. `url(/hero.jpg) center/cover`. A warm gradient is used when omitted. */
  image?: string;
  /** Overlay colour. Default black at 50%. */
  overlay?: string;
  /** "banner" (default, short) or "tall". */
  size?: "banner" | "tall";
  /** Vertical alignment of the text. */
  position?: "center" | "top" | "bottom";
  children?: ReactNode;
  className?: string;
};

/** Title banner for the top of pages: photo, 50% black overlay, centred Nordique Pro title in sand. */
export function PageHero({ title, eyebrow, description, ctaLabel, ctaHref, image, overlay, size = "banner", position = "center", children, className }: PageHeroProps) {
  return (
    <section className={["mjs-hero", `mjs-hero--${size}`, `mjs-hero--${position}`, className].filter(Boolean).join(" ")}>
      <div className="mjs-hero__img" style={{ background: image || "linear-gradient(120deg,#6f5a46,#3d2f24 60%,#8a7258)" }} />
      <div className="mjs-hero__overlay" style={overlay ? { background: overlay } : undefined} />
      <div className={["mjs-hero__body", size === "tall" && "mjs-hero__body--tall"].filter(Boolean).join(" ")}>
        {eyebrow ? <p className="mjs-eyebrow mjs-eyebrow--sand">{eyebrow}</p> : null}
        <h1 className={["mjs-hero__title", size === "tall" && "mjs-hero__title--tall"].filter(Boolean).join(" ")}>{title}</h1>
        {description ? <p className="mjs-hero__desc">{description}</p> : null}
        {ctaLabel ? <CtaLink variant="hero" label={ctaLabel} href={ctaHref ?? "#"} /> : null}
        {children}
      </div>
    </section>
  );
}
