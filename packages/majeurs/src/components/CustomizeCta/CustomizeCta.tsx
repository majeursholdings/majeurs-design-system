import "./CustomizeCta.css";
import { CtaLink } from "../CtaLink/CtaLink";

export type CustomizeCtaProps = {
  eyebrow?: string;
  title?: string;
  ctaLabel?: string;
  href?: string;
  /** CSS background for the photo. */
  image?: string;
  /** Edge-to-edge instead of boxed at 1300px. */
  fullBleed?: boolean;
  className?: string;
};

/** Photo band with a 55% black overlay, eyebrow, display line and a button with arrow. */
export function CustomizeCta({ eyebrow = "Made for you", title = "Customize your furniture style", ctaLabel = "Start your custom order", href = "#", image, fullBleed, className }: CustomizeCtaProps) {
  return (
    <section className={[!fullBleed && "mjs-cc--pad", className].filter(Boolean).join(" ") || undefined}>
      <div className={["mjs-cc", fullBleed && "mjs-cc--full"].filter(Boolean).join(" ")}>
        <div className="mjs-cc__img" style={{ background: image || "linear-gradient(120deg,#7b6650,#3c2f25 65%,#8d7a62)" }} />
        <div className="mjs-cc__overlay" aria-hidden="true" />
        <div className="mjs-cc__body">
          <p className="mjs-cc__eb">{eyebrow}</p>
          <p className="mjs-cc__title">{title}</p>
          <CtaLink variant="primary" href={href} arrow label={ctaLabel} className="mjs-cc__cta" />
        </div>
      </div>
    </section>
  );
}
