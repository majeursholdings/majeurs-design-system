import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import "../../styles/base.css";
import "./InternalOverviewCard.css";

export interface OverviewTrend {
  direction: "up" | "down" | "flat";
  /** true when the direction is good news (green), false when bad (red). Ignored for flat. */
  good?: boolean;
}

export interface OverviewItem {
  label: string;
  value: ReactNode;
  /** Full-precision value shown as a tooltip when `value` is abbreviated. */
  exactValue?: string;
  /** Small line under the value; shown with a trend arrow when `trend` is set. */
  note?: string;
  trend?: OverviewTrend;
  /** Tints the cell for attention. */
  tone?: "warning" | "danger";
}

export interface InternalOverviewCardProps {
  items: OverviewItem[];
  "aria-label"?: string;
  className?: string;
}

/** A strip of headline figures (a description list laid out as joined cells). */
export function InternalOverviewCard({ items, className, ...aria }: InternalOverviewCardProps) {
  return (
    <dl className={cx("mji mji-ov", className)} aria-label={aria["aria-label"]}>
      {items.map((it) => {
        const tr = it.trend;
        const icon = tr ? (tr.direction === "up" ? "up" : tr.direction === "down" ? "down" : "minus") : null;
        const trendCls = tr ? (tr.direction === "flat" ? "mji-ov__trend--flat" : tr.good ? "mji-ov__trend--good" : "mji-ov__trend--bad") : "";
        const exact = typeof it.value === "string" && it.exactValue && it.exactValue !== it.value ? it.exactValue : it.exactValue && typeof it.value !== "string" ? it.exactValue : undefined;
        return (
          <div key={it.label} className={cx("mji-ov__cell", it.tone && `mji-ov__cell--${it.tone}`)}>
            <dt className="mji-ov__label">{it.label}</dt>
            <dd className="mji-ov__value" title={exact}>
              {it.value}
            </dd>
            {it.note && tr && icon ? (
              <dd className={cx("mji-ov__trend", trendCls)}>
                <Icon name={icon} size={16} />
                {it.note}
              </dd>
            ) : it.note ? (
              <dd className="mji-ov__note">{it.note}</dd>
            ) : null}
          </div>
        );
      })}
    </dl>
  );
}
