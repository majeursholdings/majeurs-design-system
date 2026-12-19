"use client";
import { useId, useState, type KeyboardEvent } from "react";
import "./SearchForm.css";

export type SearchSuggestion = { title: string; eyebrow?: string; meta?: string; href?: string };

export type SearchFormProps = {
  /** "field" (default): bordered field with a square icon button. "panel": borderless header panel with an arrow button. */
  variant?: "field" | "panel";
  placeholder?: string;
  defaultValue?: string;
  /** Products to suggest once three characters are typed. Omit for a plain search box. */
  suggestions?: SearchSuggestion[];
  onSearch?: (term: string) => void;
  className?: string;
};

const Ic = ({ size, sw, children }: { size: number; sw: number; children: React.ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const SearchIc = ({ size, sw }: { size: number; sw: number }) => (
  <Ic size={size} sw={sw}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </Ic>
);

/** Site search with optional live suggestions (arrow keys, Escape). */
export function SearchForm({ variant = "field", placeholder = "Search Products...", defaultValue = "", suggestions = [], onSearch, className }: SearchFormProps) {
  const uid = useId();
  const panel = variant === "panel";
  const [val, setVal] = useState(defaultValue);
  const [active, setActive] = useState(-1);
  const [expanded, setExpanded] = useState(true);
  const term = val.trim();
  const q = term.toLowerCase();
  const items = term.length >= 3 ? suggestions.filter((s) => s.title.toLowerCase().includes(q) || (s.eyebrow ?? "").toLowerCase().includes(q)) : [];
  const show = suggestions.length > 0 && expanded && term.length >= 3;

  function key(e: KeyboardEvent<HTMLInputElement>) {
    if (!show) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!items.length) return;
      setActive(e.key === "ArrowDown" ? (active + 1) % items.length : active <= 0 ? items.length - 1 : active - 1);
    } else if (e.key === "Escape") {
      e.stopPropagation();
      setExpanded(false);
      setActive(-1);
    }
  }

  return (
    <div className={["mjs-sf", className].filter(Boolean).join(" ")}>
      <form
        className={["mjs-sf__form", panel && "mjs-sf__form--panel"].filter(Boolean).join(" ")}
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          onSearch?.(term);
        }}
      >
        <div className="mjs-sf__field">
          {panel ? (
            <span className="mjs-sf__icon">
              <SearchIc size={20} sw={1.5} />
            </span>
          ) : null}
          <input
            type="search"
            className={["mjs-sf__input", panel && "mjs-sf__input--panel"].filter(Boolean).join(" ")}
            placeholder={placeholder}
            aria-label={placeholder}
            autoComplete="off"
            value={val}
            role={suggestions.length ? "combobox" : undefined}
            aria-expanded={suggestions.length ? show : undefined}
            aria-autocomplete={suggestions.length ? "list" : undefined}
            aria-controls={show ? uid : undefined}
            onChange={(e) => {
              setVal(e.target.value);
              setExpanded(true);
              setActive(-1);
            }}
            onKeyDown={key}
          />
        </div>
        <button type="submit" aria-label="Search" className={["mjs-sf__btn", panel && "mjs-sf__btn--panel"].filter(Boolean).join(" ")}>
          {panel ? (
            <Ic size={16} sw={2}>
              <path d="M18 8L22 12L18 16" />
              <path d="M2 12H22" />
            </Ic>
          ) : (
            <SearchIc size={14} sw={2} />
          )}
        </button>
      </form>
      {show ? (
        <div className={["mjs-sf__pop", panel && "mjs-sf__pop--panel"].filter(Boolean).join(" ")}>
          <ul id={uid} role="listbox" aria-label="Suggestions" className={panel ? "mjs-sf__list--panel" : "mjs-sf__list"}>
            {items.map((s, i) => (
              <li key={s.title} role="option" aria-selected={i === active}>
                <a href={s.href ?? "#"} tabIndex={-1} onMouseEnter={() => setActive(i)} className={["mjs-sf__opt", i === active && "is-active"].filter(Boolean).join(" ")}>
                  <span className={["mjs-sf__thumb", panel && "mjs-sf__thumb--lg"].filter(Boolean).join(" ")} />
                  <span className="mjs-sf__txt">
                    {s.eyebrow ? <span className="mjs-sf__eb">{s.eyebrow}</span> : null}
                    <span className={["mjs-sf__ti", panel && "mjs-sf__ti--lg"].filter(Boolean).join(" ")}>{s.title}</span>
                    {s.meta ? <span className="mjs-sf__me">{s.meta}</span> : null}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {!items.length ? <p className="mjs-sf__none">No products match “{term}”.</p> : null}
          <a href="#" className="mjs-sf__all">
            See all results for “{term}”
            <Ic size={16} sw={1.5}>
              <path d="M18 8L22 12L18 16" />
              <path d="M2 12H22" />
            </Ic>
          </a>
        </div>
      ) : null}
    </div>
  );
}
