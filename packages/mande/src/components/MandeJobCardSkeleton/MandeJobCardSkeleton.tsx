import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "../MandeJobCard/MandeJobCard.css";
import "./MandeJobCardSkeleton.css";

export type MandeJobCardSkeletonProps = { className?: string };

/** A job card's loading state: same frame as MandeJobCard with grey blocks for photo, title, meta, description, pay, duration and action. */
export function MandeJobCardSkeleton({ className }: MandeJobCardSkeletonProps) {
  return (
    <div className={cx("mjm mjm-job", className)} aria-hidden="true">
      <i className="mjm-skel mjm-job__img mjm-jobsk__img" />
      <div className="mjm-job__body">
        <div className="mjm-col mjm-jobsk__stack">
          <i className="mjm-skel mjm-jobsk__b" style={{ height: 16, width: "75%" }} />
          <i className="mjm-skel mjm-jobsk__b" style={{ height: 12, width: "50%" }} />
        </div>
        <div className="mjm-col mjm-jobsk__stack">
          <i className="mjm-skel mjm-jobsk__b" style={{ height: 12, width: "100%" }} />
          <i className="mjm-skel mjm-jobsk__b" style={{ height: 12, width: "66%" }} />
        </div>
        <div className="mjm-job__foot mjm-job__foot--row">
          <div className="mjm-col mjm-jobsk__stack">
            <i className="mjm-skel mjm-jobsk__b" style={{ height: 16, width: 80 }} />
            <i className="mjm-skel mjm-jobsk__b" style={{ height: 12, width: 56 }} />
          </div>
          <i className="mjm-skel mjm-jobsk__b" style={{ height: 32, width: 80, borderRadius: 8 }} />
        </div>
      </div>
    </div>
  );
}
