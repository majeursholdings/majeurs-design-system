import "./BlogCard.css";

export type BlogCardProps = {
  title: string;
  href?: string;
  categories?: string[];
  /** CSS background for the 4:3 image. */
  image?: string;
  className?: string;
};

export function BlogCard({ title, href = "#", categories = [], image, className }: BlogCardProps) {
  return (
    <article className={["mjs-blog", className].filter(Boolean).join(" ")}>
      <a href={href} aria-label={title} className="mjs-blog__media">
        <span className="mjs-blog__img" style={{ background: image || "linear-gradient(135deg,#cdbfa9,#a58f74 55%,#7d6a55)" }} />
      </a>
      {categories.length ? (
        <p className="mjs-blog__cats">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
            <circle cx="7.5" cy="7.5" r=".5" />
          </svg>
          {categories.join(" · ")}
        </p>
      ) : null}
      <h3 className="mjs-blog__title">
        <a href={href}>{title}</a>
      </h3>
      <a href={href} tabIndex={-1} aria-hidden="true" className="mjs-blog__read">
        Read blog
        <svg className="mjs-blog__arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 8L22 12L18 16" />
          <path d="M2 12H22" />
        </svg>
      </a>
    </article>
  );
}
