"use client";
import { useState } from "react";
import "./Pagination.css";

export type PaginationProps = {
  totalPages: number;
  /** Controlled current page (1-based). */
  page?: number;
  defaultPage?: number;
  onChange?: (page: number) => void;
  /** Build real links, e.g. (n) => `?page=${n}`. Default "#". */
  hrefFor?: (page: number) => string;
  className?: string;
};

/** Numbered 32px squares; the current page is filled gold. Renders nothing for a single page. */
export function Pagination({ totalPages, page, defaultPage = 1, onChange, hrefFor, className }: PaginationProps) {
  const [inner, setInner] = useState(defaultPage);
  const current = page !== undefined ? page : inner;
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Pagination" className={["mjs-pg", className].filter(Boolean).join(" ")}>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <a
          key={n}
          href={hrefFor ? hrefFor(n) : "#"}
          aria-label={`Page ${n}`}
          aria-current={n === current ? "page" : undefined}
          className={["mjs-pg__n", n === current && "is-current"].filter(Boolean).join(" ")}
          onClick={(e) => {
            if (!hrefFor) e.preventDefault();
            setInner(n);
            onChange?.(n);
          }}
        >
          {n}
        </a>
      ))}
    </nav>
  );
}
