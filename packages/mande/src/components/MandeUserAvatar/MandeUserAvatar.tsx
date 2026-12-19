import { cx } from "../../lib/cx";
import { MjmIcon } from "../../lib/icons";
import "../../styles/base.css";
import "./MandeUserAvatar.css";

export type MandeUserAvatarProps = {
  /** Full name; the first letters of up to two words become the initials. */
  name?: string;
  /** Photo URL. Falls back to initials, then a user icon. */
  src?: string;
  /** Diameter in px. Default 36. */
  size?: number;
  fontSize?: number;
  className?: string;
};

/** A circular avatar showing a user's photo or, failing that, their initials. */
export function MandeUserAvatar({ name = "", src, size = 36, fontSize, className }: MandeUserAvatarProps) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  return (
    <span className={cx("mjm mjm-avatar", className)} style={{ width: size, height: size, fontSize: fontSize ?? Math.round(size * 0.38) }}>
      {src ? <span className="mjm-avatar__img" style={{ backgroundImage: `url(${src})` }} role="img" aria-label={name || "User"} /> : null}
      {!src ? initials || <MjmIcon name="user" size={Math.round(size / 2)} strokeWidth={1.75} /> : null}
    </span>
  );
}
