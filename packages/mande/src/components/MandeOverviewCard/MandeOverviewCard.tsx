import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import { MjmIcon, renderIcon, type MjmIconName } from "../../lib/icons";
import "../../styles/base.css";
import "./MandeOverviewCard.css";

export type MandeOverviewTone = "green" | "blue" | "amber" | "red" | "gray";

export type MandeOverviewCardProps = {
  label: string;
  /** The headline figure, already formatted. */
  value: ReactNode;
  /** Unabbreviated value shown as a tooltip (e.g. for "₦1.2M"). */
  fullValue?: string;
  icon?: MjmIconName | ReactNode;
  /** Shown beside the label. */
  badge?: ReactNode;
  loading?: boolean;
  /** A second line with a coloured dot and a figure. */
  detail?: { label: string; value: ReactNode; tone: MandeOverviewTone };
  href?: string;
  linkLabel?: string;
  className?: string;
};

/** A statistic card: an icon tile beside a label and a large number, an optional detail line, and a "See in details" link. */
export function MandeOverviewCard({ label, value, fullValue, icon = "wallet", badge, loading, detail, href, linkLabel = "See in details", className }: MandeOverviewCardProps) {
  return (
    <section className={cx("mjm mjm-ov", className)} aria-busy={loading || undefined}>
      <div className="mjm-ov__top">
        <div className="mjm-ov__main">
          <span className="mjm-ov__tile">{renderIcon(icon, 20, 1.75)}</span>
          <div className="mjm-ov__txt">
            <div className="mjm-ov__lab">
              <h3>{label}</h3>
              {!loading ? badge : null}
            </div>
            {loading ? (
              <i className="mjm-skel" style={{ height: 28, width: 96, marginTop: 4 }} />
            ) : (
              <p className="mjm-ov__val" title={fullValue}>
                {value}
              </p>
            )}
          </div>
        </div>
        {detail ? (
          <div className="mjm-ov__detail">
            <span className="mjm-ov__dl">
              <span className={cx("mjm-ov__dot", `mjm-ov__dot--${detail.tone}`)} aria-hidden="true" />
              <span>{detail.label}</span>
            </span>
            {loading ? <i className="mjm-skel" style={{ height: 16, width: 48 }} /> : <span className={cx("mjm-ov__dv", `mjm-ov__dv--${detail.tone}`)}>{detail.value}</span>}
          </div>
        ) : null}
      </div>
      {href ? (
        <a href={href} className="mjm-ov__link">
          {linkLabel}
          <MjmIcon name="arrow" size={16} className="mjm-ov__arrow" />
        </a>
      ) : null}
    </section>
  );
}
