import { cx } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import "../../styles/base.css";
import "./InternalPasswordChecklist.css";

export interface PasswordRule {
  id: string;
  label: string;
  test: (password: string) => boolean;
}

export const PASSWORD_RULES: PasswordRule[] = [
  { id: "length", label: "At least 12 characters", test: (s) => s.length >= 12 },
  { id: "upper", label: "An uppercase letter", test: (s) => /[A-Z]/.test(s) },
  { id: "lower", label: "A lowercase letter", test: (s) => /[a-z]/.test(s) },
  { id: "number", label: "A number", test: (s) => /\d/.test(s) },
  { id: "symbol", label: "A symbol, such as ! ? # or @", test: (s) => /[^A-Za-z0-9]/.test(s) },
];

export interface InternalPasswordChecklistProps {
  password?: string;
  /** Override the default rule set. */
  rules?: PasswordRule[];
  className?: string;
}

export function InternalPasswordChecklist({ password = "", rules = PASSWORD_RULES, className }: InternalPasswordChecklistProps) {
  return (
    <ul aria-label="Password requirements" className={cx("mji mji-pwl", className)}>
      {rules.map((r) => {
        const met = r.test(password);
        return (
          <li key={r.id} className={cx("mji-pwl__item", met && "is-met")}>
            <Icon name={met ? "check" : "minus"} size={16} />
            {r.label}
            <span className="mji-sr">{met ? " (met)" : " (not met yet)"}</span>
          </li>
        );
      })}
    </ul>
  );
}
