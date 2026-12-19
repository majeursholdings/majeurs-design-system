import { cx } from "../../lib/cx";
import { MjmIcon } from "../../lib/icons";
import { Logo } from "../Logo/Logo";
import { MandeUserAvatar } from "../MandeUserAvatar/MandeUserAvatar";
import "../../styles/base.css";
import "./MandeTopbarControls.css";

export type MandeTopbarControlsProps = {
  /** Signed-in user's name (shown on desktop, used for initials). */
  name?: string;
  hasUnread?: boolean;
  /** Phone layout: wordmark on the left, bare icons on the right. */
  mobile?: boolean;
  /** Render only the controls without the bar around them. */
  bar?: boolean;
  bellOpen?: boolean;
  menuOpen?: boolean;
  onBellClick?: () => void;
  onMenuClick?: () => void;
  className?: string;
};

/** The controls at the right of the dashboard top bar: a notification bell with an unread dot and the profile card that opens the user menu. */
export function MandeTopbarControls({ name = "", hasUnread, mobile, bar = true, bellOpen, menuOpen, onBellClick, onMenuClick, className }: MandeTopbarControlsProps) {
  const dot = hasUnread ? <span className={cx("mjm-bell__dot", mobile && "mjm-bell__dot--sm")} /> : null;
  const bell = mobile ? (
    <button type="button" className="mjm-bell mjm-bell--bare" aria-label={hasUnread ? "Notifications, unread" : "Notifications"} onClick={onBellClick}>
      <MjmIcon name="bell" size={20} strokeWidth={1.75} className="mjm-bell__ico--sm" />
      {dot}
    </button>
  ) : (
    <button type="button" className="mjm-bell" aria-label={hasUnread ? "Notifications, unread" : "Notifications"} data-open={bellOpen ? "" : undefined} onClick={onBellClick}>
      <MjmIcon name="bell" size={18} strokeWidth={1.75} />
      {dot}
    </button>
  );
  const user = mobile ? (
    <button type="button" className="mjm-usercard mjm-usercard--bare" aria-label="Open user menu" onClick={onMenuClick}>
      <MandeUserAvatar name={name} size={32} />
    </button>
  ) : (
    <button type="button" className="mjm-usercard" aria-haspopup="menu" aria-expanded={!!menuOpen} data-open={menuOpen ? "" : undefined} onClick={onMenuClick}>
      <MandeUserAvatar name={name} size={28} fontSize={12} />
      {name ? <span className="mjm-usercard__name">{name}</span> : null}
      <MjmIcon name="down" size={16} className="mjm-usercard__chev" />
    </button>
  );
  const inner = (
    <>
      <span className="mjm-topbar__cell">{bell}</span>
      <span className="mjm-topbar__cell">{user}</span>
    </>
  );
  if (!bar) return <div className={cx("mjm mjm-controls", className)}>{inner}</div>;
  return (
    <div className={cx("mjm", mobile ? "mjm-topbar mjm-topbar--mobile" : "mjm-topbar", className)}>
      {mobile ? <Logo format="text" /> : null}
      <div className="mjm-controls">{inner}</div>
    </div>
  );
}
