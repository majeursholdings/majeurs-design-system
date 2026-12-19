"use client";

import { useState, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import "../../styles/base.css";
import "./Table.css";

export type TableColumn<T> = {
  key: string;
  header: ReactNode;
  className?: string;
  /** Custom cell. Defaults to `row[key]`. */
  cell?: (row: T) => ReactNode;
};

export type TableProps<T extends Record<string, unknown> = Record<string, unknown>> = {
  columns: TableColumn<T>[];
  rows: T[];
  rowsPerPage?: number;
  searchPlaceholder?: string;
  /** A select filter on one row field. */
  filter?: { label: string; field: keyof T & string; options: string[] };
  /** Rendered at the right of the toolbar (e.g. an export Button). */
  toolbarAction?: ReactNode;
  loading?: boolean;
  error?: string;
  emptyMessage?: string;
  className?: string;
};

function pageNumbers(cur: number, total: number): Array<number | "…"> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const l = Math.max(cur - 1, 2);
  const r = Math.min(cur + 1, total - 1);
  const out: Array<number | "…"> = [1];
  if (l > 2) out.push("…");
  for (let p = l; p <= r; p++) out.push(p);
  if (r < total - 1) out.push("…");
  out.push(total);
  return out;
}

/** Data table with toolbar search, an optional select filter, loading/error/empty states and numbered pagination. */
export function Table<T extends Record<string, unknown> = Record<string, unknown>>({
  columns,
  rows,
  rowsPerPage = 5,
  searchPlaceholder = "Search",
  filter,
  toolbarAction,
  loading,
  error,
  emptyMessage = "No results found",
  className,
}: TableProps<T>) {
  const [search, setSearch] = useState("");
  const [filterValue, setFilterValue] = useState("");
  const [requested, setPage] = useState(1);

  const needle = search.trim().toLowerCase();
  const shown = rows.filter((r) => {
    if (filterValue && filter && String(r[filter.field]) !== filterValue) return false;
    return !needle || JSON.stringify(r).toLowerCase().includes(needle);
  });
  const pages = Math.max(1, Math.ceil(shown.length / rowsPerPage));
  const page = Math.min(requested, pages);
  const slice = loading || error ? [] : shown.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const from = shown.length ? (page - 1) * rowsPerPage + 1 : 0;

  return (
    <div className={cx("mjm-table", className)}>
      <div className="mjm-table__toolbar">
        <div className="mjm-table__search">
          <svg className="mjm-table__search-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            value={search}
            placeholder={searchPlaceholder}
            aria-label="Search"
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        {filter ? (
          <label className="mjm-table__filter">
            <span>{filter.label}:</span>
            <select
              value={filterValue}
              onChange={(e) => {
                setFilterValue(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All</option>
              {filter.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        {toolbarAction ? <div className="mjm-table__action">{toolbarAction}</div> : null}
      </div>
      <div className="mjm-table__box">
        <div className="mjm-table__scroll">
          <table>
            <thead>
              <tr>
                {columns.map((c) => (
                  <th key={c.key} scope="col" className={c.className}>
                    {c.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody aria-busy={loading || undefined}>
              {loading ? (
                [0, 1, 2].map((i) => (
                  <tr key={i}>
                    {columns.map((c) => (
                      <td key={c.key}>
                        <i className="mjm-skel mjm-table__skel" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : error ? (
                <tr>
                  <td colSpan={columns.length} className="mjm-table__msg mjm-table__msg--err" role="alert">
                    {error}
                  </td>
                </tr>
              ) : !slice.length ? (
                <tr>
                  <td colSpan={columns.length} className="mjm-table__msg">
                    {emptyMessage}
                  </td>
                </tr>
              ) : (
                slice.map((r, i) => (
                  <tr key={i}>
                    {columns.map((c) => (
                      <td key={c.key} className={c.className}>
                        {c.cell ? c.cell(r) : (r[c.key] as ReactNode)}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="mjm-table__foot">
          <span>{`Showing ${from}\u2013${Math.min(page * rowsPerPage, shown.length)} of ${shown.length}`}</span>
          <nav className="mjm-table__pages" aria-label="Pagination">
            <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => setPage(page - 1)}>
              ‹
            </button>
            {pageNumbers(page, pages).map((n, i) =>
              n === "…" ? (
                <span key={"e" + i} className="mjm-table__gap">
                  {n}
                </span>
              ) : (
                <button
                  type="button"
                  key={n}
                  className={n === page ? "is-active" : undefined}
                  aria-current={n === page ? "page" : undefined}
                  onClick={() => setPage(n)}
                >
                  {n}
                </button>
              ),
            )}
            <button type="button" aria-label="Next page" disabled={page >= pages} onClick={() => setPage(page + 1)}>
              ›
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}
