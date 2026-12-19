import type { ElementType, HTMLAttributes } from "react";
import "./SectionHeading.css";

export type SectionHeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** Heading element to render. Default h3. */
  as?: ElementType;
};

/** Nordique Pro section heading: 40px desktop, 32px tablet, 24px mobile, capitalised. */
export function SectionHeading({ as: Tag = "h3", className, children, ...rest }: SectionHeadingProps) {
  return (
    <Tag {...rest} className={["mjs-heading", className].filter(Boolean).join(" ")}>
      {children}
    </Tag>
  );
}
