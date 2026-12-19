"use client";
import { useMemo, useState, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import { Icon } from "../../lib/icons";
import "../../styles/base.css";
import "./Table.css";

export interface TableColumn<T> {
  key: string;
  header: ReactNode;
  /** Custom cell. Defaults to row[key]. */
  cell?: (row: T) => ReactNode;
  /** "end" right-aligns header and cells with tabular figures (money, counts, hours). */
  align?: "start" | "end" | "center";
  className?: string;
}

export interface TableFilter {
  /** Row field compared against the chosen option. */
  field: string;
  label: string;
  options: Array<string | { value: string; label: string }>;
}

export interface TableProps<T extends Record<string, unknown>> {
  columns: TableColumn<T>[];
  rows: T[];
  /** Stable row key. Defaults to row.id, then the index. */
  getRowId?: (row: T, index: number) => string;
  rowsPerPage?: number;
  /** Show the search box (default true). Matches any field of the row. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Up to 3 select filters. */
  filters?: TableFilter[];
  /** Right side of the toolbar: the view's one primary action, Export... */
  toolbarActions?: ReactNode;
  /** Row actions. Each adds an icon button in a trailing Actions column. */
  onView?: (row: T) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  /** Extra per-row content in the Actions column (e.g. InternalFollowUpMenu). */
  rowActions?: (row: T) => ReactNode;
  /** Shows skeleton rows. */
  loading?: boolean;
  /** Shows this message instead of rows. */
  error?: ReactNode;
  emptyMessage?: ReactNode;
  /** Accessible name of the table. */
  "aria-label"?: string;
  className?: string;
}

const SKEL_W = ["75%", "50%", "66%", "33%"];

function pageNumbers(cur: number, total: number): Array<number | "gap"> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const l = Math.max(cur - 1, 2), r = Math.min(cur + 1, total - 1);
  const out: Array<number | "gap"> = [1];
  if (l > 2) out.push("gap");
  for (let p = l; p <= r; p++) out.push(p);
  if (r < total - 1) out.push("gap");
  out.push(total);
  return out;
}

/** Data table card: toolbar (search, filters, actions), sortable-width columns, row actions, skeleton / error / empty states and windowed pagination. Client-side; feed it already-fetched rows. */
export function Table<T extends Record<string, unknown>>({
  columns, rows, getRowId, rowsPerPage = 10, searchable = true, searchPlaceholder = "Search", filters = [], toolbarActions,
  onView, onEdit, onDelete, rowActions, loading, error, emptyMessage = "No results found", className, ...aria
}: TableProps<T>) {
  const [q, setQ] = useState("");
  const [fv, setFv] = useState<Record<string, string>>({});
  const [page, setPage] = useState(1);
  const hasActions = !!(onView || onEdit || onDelete || rowActions);
  const colCount = columns.length + (hasActions ? 1 : 0);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows.filter((r) => {
      for (const f of filters) if (fv[f.field] && String(r[f.field]) !== fv[f.field]) return false;
      return !needle || JSON.stringify(Object.values(r)).toLowerCase().includes(needle);
    });
  }, [rows, q, fv, filters]);

  const pages = Math.max(1, Math.ceil(shown.length / rowsPerPage));
  const cur = Math.min(page, pages);
  const slice = loading || error ? [] : shown.slice((cur - 1) * rowsPerPage, cur * rowsPerPage);
  const from = shown.length ? (cur - 1) * rowsPerPage + 1 : 0;
  const alignCls = (a?: string) => (a === "end" ? "is-end mji-tab" : a === "center" ? "is-center" : undefined);

  return (
    <div className={cx("mji mji-dt", className)}>
      <div className="mji-dt__toolbar">
        {searchable ? (
          <div className="mji-search">
            <Icon name="search" size={20} />
            <input type="search" value={q} placeholder={searchPlaceholder} aria-label={searchPlaceholder} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
          </div>
        ) : null}
        {filters.slice(0, 3).map((f) => (
          <label key={f.field} className="mji-dt__filter">
            <span>{f.label}</span>
            <select className="mji-control mji-control--h" value={fv[f.field] ?? ""} onChange={(e) => { setFv({ ...fv, [f.field]: e.target.value }); setPage(1); }}>
              <option value="">All</option>
              {f.options.map((o) => {
                const v = typeof o === "string" ? o : o.value;
                return <option key={v} value={v}>{typeof o === "string" ? o : o.label}</option>;
              })}
            </select>
          </label>
        ))}
        {toolbarActions ? <div className="mji-dt__actions">{toolbarActions}</div> : null}
      </div>
      <div className="mji-dt__scroll">
        <table className="mji-dt__table" aria-label={aria["aria-label"]} aria-busy={loading || undefined}>
          <thead>
            <tr>
              {columns.map((c) => <th key={c.key} scope="col" className={cx(alignCls(c.align), c.className)}>{c.header}</th>)}
              {hasActions ? <th scope="col" className="is-end"><span className="mji-sr">Actions</span></th> : null}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }, (_, r) => (
                <tr key={r} aria-hidden="true">
                  {Array.from({ length: colCount }, (_, c) => (
                    <td key={c}>
                      <span className={cx("mji-dt__skel", columns[c]?.align === "end" && "is-end")} style={{ width: SKEL_W[(r + c) % SKEL_W.length] }} />
                    </td>
                  ))}
                </tr>
              ))
            ) : error ? (
              <tr><td colSpan={colCount} className="mji-dt__msg mji-dt__msg--err" role="alert">{error}</td></tr>
            ) : !slice.length ? (
              <tr><td colSpan={colCount} className="mji-dt__msg">{emptyMessage}</td></tr>
            ) : (
              slice.map((r, i) => {
                const id = getRowId ? getRowId(r, i) : r.id !== undefined ? String(r.id) : String(i);
                return (
                  <tr key={id}>
                    {columns.map((c) => (
                      <td key={c.key} className={cx(alignCls(c.align), c.align === "end" && "mji-nowrap", c.className)}>
                        {c.cell ? c.cell(r) : (r[c.key] as ReactNode)}
                      </td>
                    ))}
                    {hasActions ? (
                      <td className="is-end">
                        <span className="mji-dt__rowactions">
                          {rowActions ? rowActions(r) : null}
                          {onView ? <button type="button" className="mji-iconbtn mji-iconbtn--md" aria-label="View" title="View" onClick={() => onView(r)}><Icon name="eye" size={16} /></button> : null}
                          {onEdit ? <button type="button" className="mji-iconbtn mji-iconbtn--md" aria-label="Edit" title="Edit" onClick={() => onEdit(r)}><Icon name="pencil" size={16} /></button> : null}
                          {onDelete ? <button type="button" className="mji-iconbtn mji-iconbtn--md mji-iconbtn--dangerhover" aria-label="Delete" title="Delete" onClick={() => onDelete(r)}><Icon name="trash" size={16} /></button> : null}
                        </span>
                      </td>
                    ) : null}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <div className="mji-dt__foot">
        <span className="mji-tab" aria-live="polite">
          Showing {from}{"\u2013"}{Math.min(cur * rowsPerPage, shown.length)} of {shown.length}
        </span>
        <nav className="mji-dt__pages" aria-label="Pagination">
          <button type="button" className="mji-iconbtn mji-iconbtn--md" aria-label="Previous page" disabled={cur <= 1} onClick={() => setPage(cur - 1)}><Icon name="chevL" size={16} /></button>
          {pageNumbers(cur, pages).map((n, i) =>
            n === "gap" ? (
              <span key={"g" + i} className="mji-dt__gap" aria-hidden="true">{"\u2026"}</span>
            ) : (
              <button key={n} type="button" className={cx("mji-dt__page mji-tab", n === cur && "is-active")} aria-current={n === cur ? "page" : undefined} onClick={() => setPage(n)}>{n}</button>
            ),
          )}
          <button type="button" className="mji-iconbtn mji-iconbtn--md" aria-label="Next page" disabled={cur >= pages} onClick={() => setPage(cur + 1)}><Icon name="chevR" size={16} /></button>
        </nav>
      </div>
    </div>
  );
}
