"use client";

import { useState } from "react";
import { cx } from "../../lib/cx";
import { MjmIcon } from "../../lib/icons";
import "../../styles/base.css";
import "./MandePlatformErrorView.css";

export type MandePlatformErrorViewProps = {
  /** Platform that failed, e.g. "Manufacturer platform". */
  platformName?: string;
  errorName?: string;
  digest?: string;
  message?: string;
  stack?: string;
  /** Show the Try again button. Default true. */
  showReset?: boolean;
  /** Next.js error boundary reset. */
  onReset?: () => void;
  /** Defaults to window.location.reload(). */
  onReload?: () => void;
  homeHref?: string;
  homeLabel?: string;
  className?: string;
};

/** The error boundary screen for a dashboard page: says what failed, shows the error, and offers retry, reload and a way home. */
export function MandePlatformErrorView({
  platformName = "Application",
  errorName = "Error",
  digest,
  message = "An unexpected error occurred.",
  stack,
  showReset = true,
  onReset,
  onReload,
  homeHref = "/",
  homeLabel = "Return home",
  className,
}: MandePlatformErrorViewProps) {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copy() {
    const text = [errorName + ": " + message, digest ? "Digest: " + digest : "", stack ?? ""].filter(Boolean).join("\n");
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard unavailable: still show feedback */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={cx("mjm mjm-err", className)}>
      <div className="mjm-err__card" role="alert">
        <div className="mjm-err__head">
          <div className="mjm-err__ico">
            <MjmIcon name="alert" size={24} />
          </div>
          <div className="mjm-err__hd">
            <div className="mjm-err__badges">
              <span className="mjm-err__pill">{platformName}</span>
              <span className="mjm-err__iso">Isolated Error Boundary</span>
            </div>
            <h1>Failed to load page content</h1>
            <p>{`An error occurred in this view. Other sections of ${platformName} and other platforms remain unaffected.`}</p>
          </div>
        </div>
        <div className="mjm-err__box">
          <div className="mjm-err__boxrow">
            <div className="mjm-err__boxmain">
              <div className="mjm-err__names">
                <span className="mjm-err__chip">{errorName}</span>
                {digest ? <span className="mjm-err__digest">{"Digest: " + digest}</span> : null}
              </div>
              <p className="mjm-err__msg">{message}</p>
            </div>
            <button type="button" className="mjm-err__copy" onClick={copy} title="Copy error details to clipboard">
              {copied ? <MjmIcon name="check" size={14} className="mjm-err__ok" /> : <MjmIcon name="copy" size={14} />}
              <span>{copied ? "Copied" : "Copy details"}</span>
            </button>
          </div>
          {stack ? (
            <div className="mjm-err__stack">
              <button type="button" className="mjm-err__toggle" onClick={() => setShow(!show)} aria-expanded={show}>
                <MjmIcon name={show ? "down" : "right"} size={14} />
                <span>{show ? "Hide technical stack trace" : "View technical stack trace"}</span>
              </button>
              {show ? <pre>{stack}</pre> : null}
            </div>
          ) : null}
        </div>
        <div className="mjm-err__actions">
          {showReset ? (
            <button type="button" className="mjm-err__btn mjm-err__btn--primary" onClick={onReset}>
              <MjmIcon name="redo" size={16} />
              <span>Try again</span>
            </button>
          ) : null}
          <button type="button" className="mjm-err__btn mjm-err__btn--outline" onClick={onReload ?? (() => window.location.reload())}>
            <MjmIcon name="refresh" size={16} />
            <span>Reload page</span>
          </button>
          <a href={homeHref} className="mjm-err__btn mjm-err__btn--link">
            <MjmIcon name="home" size={16} />
            <span>{homeLabel}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
