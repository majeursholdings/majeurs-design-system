"use client";
import { useState, type ReactNode } from "react";
import "./Table.css";

export type TableColumn<T> = {
  key: string;
  header: ReactNode;
  className?: string;
  /** Custom cell renderer. Defaults to row[key]. */
  cell?: (row: T) => ReactNode;
};

export type TableFilter = { field: string; label: string; options: string[] };

export type TableProps<T> = {
  columns: TableColumn<T>[];
  rows: T[];
  rowsPerPage?: number;
  searchPlaceholder?: string;
  filter?: TableFilter;
  /** Content aligned right in the toolbar, e.g. an "Add" button. */
  toolbarAction?: ReactNode;
  loading?: boolean;
  error?: string;
  emptyMessage?: string;
  className?: string;
};

function pageNumbers(cur: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const l = Math.max(cur - 1, 2);
  const r = Math.min(cur + 1, total - 1);
  const out: (number | "…")[] = [1];
  if (l > 2) out.push("…");
  for (let p = l; p <= r; p++) out.push(p);
  if (r < total - 1) out.push("…");
  out.push(total);
  return out;
}

/** Searchable, filterable, paged data table with loading, error and empty states (client-side). */
export function Table<T extends object>({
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
  const [page, setPage] = useState(1);

  const shown = rows.filter((r) => {
    if (filterValue && filter && String((r as Record<string, unknown>)[filter.field]) !== filterValue) return false;
    return !search || JSON.stringify(r).toLowerCase().includes(search.toLowerCase());
  });
  const pages = Math.max(1, Math.ceil(shown.length / rowsPerPage));
  const current = Math.min(page, pages);
  const slice = loading || error ? [] : shown.slice((current - 1) * rowsPerPage, current * rowsPerPage);
  const from = shown.length ? (current - 1) * rowsPerPage + 1 : 0;

  return (
    <div className={["mjs-table", className].filter(Boolean).join(" ")}>
      <div className="mjs-table__toolbar">
        <div className="mjs-table__search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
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
          <label className="mjs-table__filter">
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
        {toolbarAction ? <div className="mjs-table__action">{toolbarAction}</div> : null}
      </div>
      <div className="mjs-table__box">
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
          <tbody>
            {loading ? (
              [0, 1, 2].map((i) => (
                <tr key={i}>
                  {columns.map((c) => (
                    <td key={c.key}>
                      <i className="mjs-table__skel" />
                    </td>
                  ))}
                </tr>
              ))
            ) : error ? (
              <tr>
                <td colSpan={columns.length} className="mjs-table__msg mjs-table__msg--err" role="alert">
                  {error}
                </td>
              </tr>
            ) : !slice.length ? (
              <tr>
                <td colSpan={columns.length} className="mjs-table__msg">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              slice.map((r, i) => (
                <tr key={i}>
                  {columns.map((c) => (
                    <td key={c.key} className={c.className}>
                      {c.cell ? c.cell(r) : ((r as Record<string, unknown>)[c.key] as ReactNode)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
        <div className="mjs-table__foot">
          <span>
            Showing {from}–{Math.min(current * rowsPerPage, shown.length)} of {shown.length}
          </span>
          <div className="mjs-table__pages">
            <button type="button" aria-label="Previous page" disabled={current <= 1} onClick={() => setPage(current - 1)}>
              ‹
            </button>
            {pageNumbers(current, pages).map((n, i) =>
              n === "…" ? (
                <span key={`e${i}`} className="mjs-table__gap">
                  {n}
                </span>
              ) : (
                <button
                  type="button"
                  key={n}
                  className={n === current ? "is-active" : ""}
                  aria-current={n === current ? "page" : undefined}
                  onClick={() => setPage(n)}
                >
                  {n}
                </button>
              ),
            )}
            <button type="button" aria-label="Next page" disabled={current >= pages} onClick={() => setPage(current + 1)}>
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
