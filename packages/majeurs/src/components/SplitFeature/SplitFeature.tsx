import type { ElementType, ReactNode } from "react";
import "../../styles/base.css";
import "./SplitFeature.css";

export type SplitFeatureProps = {
  title: ReactNode;
  eyebrow?: ReactNode;
  /** CSS background for the media side. Default a warm photo gradient. */
  image?: string;
  /** Extra content layered on the media side. */
  media?: ReactNode;
  imageSide?: "left" | "right";
  /** Heading element. Default h2. */
  as?: ElementType;
  /** Copy paragraphs. */
  children?: ReactNode;
  /** Buttons. */
  actions?: ReactNode;
  className?: string;
};

/** Two-column block: image on one side, eyebrow, heading, copy and buttons on the other. */
export function SplitFeature({ title, eyebrow, image, media, imageSide = "left", as: Hd = "h2", children, actions, className }: SplitFeatureProps) {
  return (
    <section className={["mjs-split", className].filter(Boolean).join(" ")}>
      <div className="mjs-split__in">
        <div className={["mjs-split__media", imageSide === "right" && "mjs-split__media--right"].filter(Boolean).join(" ")} style={{ background: image || "linear-gradient(135deg,#cdbfa9,#a58f74 55%,#7d6a55)" }}>
          {media}
        </div>
        <div className="mjs-split__text">
          {eyebrow ? <p className="mjs-eyebrow">{eyebrow}</p> : null}
          <Hd className="mjs-h3">{title}</Hd>
          {children ? <div className="mjs-split__copy">{children}</div> : null}
          {actions ? <div className="mjs-split__actions">{actions}</div> : null}
        </div>
      </div>
    </section>
  );
}
