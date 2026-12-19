import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import { mjmNaira } from "../../lib/format";
import { MjmIcon } from "../../lib/icons";
import "../../styles/base.css";
import "./MandeJobCard.css";

export type MandeJobCardProps = {
  title: string;
  /** Line under the title (location, category, posted date). */
  meta?: ReactNode;
  description?: string;
  /** Pay in naira. */
  price: number;
  /** How long the job runs, e.g. "3 weeks". */
  duration?: string;
  /** Photo URL; a soft grey gradient is shown when omitted. */
  image?: string;
  /** The title's link, stretched over the whole card. */
  href?: string;
  /** A status or action beside the pay. */
  trailing?: ReactNode;
  className?: string;
};

/** A job listed as a card: photo, title, meta line, two-line description, pay and duration, with a status or action beside the pay. */
export function MandeJobCard({ title, meta, description, price, duration, image, href = "#", trailing, className }: MandeJobCardProps) {
  return (
    <div className={cx("mjm mjm-job", className)}>
      <div
        className="mjm-job__img"
        aria-hidden="true"
        style={image ? { backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" } : { background: "linear-gradient(135deg,var(--mjm-mist-200),var(--mjm-mist-100))" }}
      />
      <div className="mjm-job__body">
        <div>
          <h4 className="mjm-job__title">
            <a href={href}>{title}</a>
          </h4>
          {meta ? <span className="mjm-job__meta">{meta}</span> : null}
        </div>
        {description ? <p className="mjm-job__desc">{description}</p> : null}
        <div className="mjm-job__foot">
          <div className="mjm-job__pay">
            <span className="mjm-job__price">{mjmNaira(price)}</span>
            {duration ? (
              <span className="mjm-job__dur">
                <MjmIcon name="clock" size={14} />
                <span>
                  <span className="mjm-sr">Takes </span>
                  {duration}
                </span>
              </span>
            ) : null}
          </div>
          {trailing ? <div className="mjm-job__trail">{trailing}</div> : null}
        </div>
      </div>
    </div>
  );
}
