import "../../styles/base.css";
import "./Footer.css";

export type FooterLink = { label: string; href?: string };
export type FooterColumn = { title: string; links: FooterLink[] };

export type FooterProps = {
  columns: FooterColumn[];
  /** Social links shown in the bottom bar. Strings render as "#" links. */
  socials?: (string | FooterLink)[];
  year?: number;
  /** Override the copyright line. Default "© {year} Majeurs Holdings. All rights reserved." */
  copyright?: string;
  className?: string;
};

export function Footer({ columns, socials = [], year, copyright, className }: FooterProps) {
  const line = copyright ?? `© ${year ?? new Date().getFullYear()} Majeurs Holdings. All rights reserved.`;
  return (
    <footer className={["mjs-footer", className].filter(Boolean).join(" ")}>
      <div className="mjs-footer__cols mjs-container">
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2>{c.title}</h2>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href ?? "#"}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mjs-footer__bar">
        <div className="mjs-container mjs-footer__bar-in">
          <ul>
            {socials.map((s) => {
              const l = typeof s === "string" ? { label: s, href: "#" } : { label: s.label, href: s.href ?? "#" };
              return (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              );
            })}
          </ul>
          <p>{line}</p>
        </div>
      </div>
    </footer>
  );
}
