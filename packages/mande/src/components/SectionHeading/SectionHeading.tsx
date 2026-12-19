import type { ElementType, HTMLAttributes } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./SectionHeading.css";

export type SectionHeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** Element to render. Default h3. */
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
};

/** Section title in Inter 600. Sizes step down on tablet and mobile. */
export function SectionHeading({ as = "h3", className, children, ...rest }: SectionHeadingProps) {
  const Tag = as as ElementType;
  return (
    <Tag className={cx("mjm-heading", className)} {...rest}>
      {children}
    </Tag>
  );
}
