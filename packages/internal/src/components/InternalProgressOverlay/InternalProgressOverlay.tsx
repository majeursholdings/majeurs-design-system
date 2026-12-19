import { AnimatePresence, motion } from "framer-motion";
import { cx } from "../../lib/cx";
import { useMotion } from "../../lib/motion";
import "../../styles/base.css";
import "../InternalModal/InternalModal.css";
import "./InternalProgressOverlay.css";

export interface InternalProgressOverlayProps {
  /** Defaults to true; pass false to fade it out and unmount. */
  open?: boolean;
  title: string;
  done: number;
  total: number;
  /** Singular noun for the counted items. Default "row". */
  unit?: string;
  note?: string;
  /** Cover the nearest positioned ancestor instead of the viewport. Default true. */
  contained?: boolean;
  className?: string;
}

/** Blocking progress dialog for bulk jobs (imports, exports). Not dismissible. */
export function InternalProgressOverlay({ open = true, ...rest }: InternalProgressOverlayProps) {
  return <AnimatePresence>{open ? <ProgressPanel key="progress" {...rest} /> : null}</AnimatePresence>;
}

function ProgressPanel({ title, done, total, unit = "row", note, contained = true, className }: Omit<InternalProgressOverlayProps, "open">) {
  const m = useMotion();
  const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
  const u = total === 1 ? unit : unit + "s";
  return (
    <motion.div
      className={cx("mji mji-scrim mji-scrim--blur", contained && "mji-scrim--contained")}
      initial={m.reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={m.out}
    >
      <div role="dialog" aria-modal="true" aria-label={title} aria-busy="true" className={cx("mji-modal mji-progress", className)}>
        <div className="mji-progress__top">
          <h2 className="mji-h3">{title}</h2>
          <span className="mji-h3 mji-tab" aria-hidden="true">
            {pct}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-label={title}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done}
          aria-valuetext={`${done} of ${total} ${u}`}
          className="mji-progress__track"
        >
          <motion.div className="mji-progress__bar" initial={false} animate={{ width: pct + "%" }} transition={m.reduce ? m.out : { duration: 0.3, ease: [0, 0, 0.2, 1] }} />
        </div>
        <p className="mji-progress__meta">
          <span className="mji-tab">
            {done.toLocaleString("en-NG")} of {total.toLocaleString("en-NG")} {u}
          </span>
          <span>{note ?? "Keep this tab open until it finishes."}</span>
        </p>
      </div>
    </motion.div>
  );
}
