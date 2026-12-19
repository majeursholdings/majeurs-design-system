"use client";
import { useState, type ReactNode } from "react";
import "../../styles/base.css";
import "./FilterSidebar.css";
import { SearchForm, type SearchSuggestion } from "../SearchForm/SearchForm";
import { CtaLink } from "../CtaLink/CtaLink";

export type FilterCategory = string | { label: string; href?: string };
export type FilterMaterial = { label: string; count?: number };
export type FilterSection = "categories" | "prices" | "materials";

export type FilterSidebarProps = {
  categories?: FilterCategory[];
  /** Price band labels. */
  prices?: string[];
  materials?: FilterMaterial[];
  activeCategory?: string;
  /** Section open initially. */
  openSection?: FilterSection;
  /** Selected price index (-1 none). */
  price?: number;
  selectedMaterials?: string[];
  suggestions?: SearchSuggestion[];
  onSearch?: (term: string) => void;
  onPriceChange?: (index: number) => void;
  onMaterialsChange?: (materials: string[]) => void;
  onReset?: () => void;
  className?: string;
};

const Ic = ({ size, children }: { size: number; children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

function Section({ title, open, onToggle, children }: { title: string; open: boolean; onToggle: () => void; children: ReactNode }) {
  return (
    <div className="mjs-fs__sec">
      <button type="button" aria-expanded={open} onClick={onToggle} className="mjs-fs__head">
        {title}
        <Ic size={16}>
          <path d="M5 12h14" />
          {open ? null : <path d="M12 5v14" />}
        </Ic>
      </button>
      {open ? <div className="mjs-fs__body">{children}</div> : null}
    </div>
  );
}

/** Shop archive sidebar: search, accordions for category, price and material, and a black Reset filter button. */
export function FilterSidebar({
  categories = ["Armchair", "Beds", "Children", "Office", "Sofa", "Stool", "Table"],
  prices = ["Under ₦500,000", "₦500,000 to ₦1,000,000", "₦1,000,000 to ₦2,500,000", "Over ₦2,500,000"],
  materials = [],
  activeCategory,
  openSection = "categories",
  price: priceProp = -1,
  selectedMaterials = [],
  suggestions,
  onSearch,
  onPriceChange,
  onMaterialsChange,
  onReset,
  className,
}: FilterSidebarProps) {
  const [open, setOpen] = useState<FilterSection | null>(openSection);
  const [price, setPrice] = useState(priceProp);
  const [sel, setSel] = useState(selectedMaterials);
  const tog = (k: FilterSection) => setOpen(open === k ? null : k);
  return (
    <aside aria-label="Product filters" className={["mjs-fs", className].filter(Boolean).join(" ")}>
      <p className="mjs-fs__lab">Filter by:</p>
      <SearchForm placeholder="Search Products..." suggestions={suggestions} onSearch={onSearch} />
      <div className="mjs-fs__list">
        <Section title="Filter by Categories" open={open === "categories"} onToggle={() => tog("categories")}>
          <ul className="mjs-fs__ul">
            {categories.map((c) => {
              const l = typeof c === "string" ? { label: c, href: "#" } : { label: c.label, href: c.href ?? "#" };
              return (
                <li key={l.label}>
                  <a href={l.href} aria-current={activeCategory === l.label ? "true" : undefined} className={["mjs-fs__a", activeCategory === l.label && "is-on"].filter(Boolean).join(" ")}>
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </Section>
        <Section title="Filter by Prices" open={open === "prices"} onToggle={() => tog("prices")}>
          <ul className="mjs-fs__ul">
            {prices.map((l, i) => (
              <li key={l}>
                <button
                  type="button"
                  aria-pressed={price === i}
                  className={["mjs-fs__a", price === i && "is-on"].filter(Boolean).join(" ")}
                  onClick={() => {
                    const n = price === i ? -1 : i;
                    setPrice(n);
                    onPriceChange?.(n);
                  }}
                >
                  {l}
                </button>
              </li>
            ))}
          </ul>
        </Section>
        <Section title={sel.length ? `Filter by Materials (${sel.length})` : "Filter by Materials"} open={open === "materials"} onToggle={() => tog("materials")}>
          <ul className="mjs-fs__ul mjs-fs__ul--scroll">
            {materials.map((m) => {
              const on = sel.includes(m.label);
              return (
                <li key={m.label}>
                  <label className="mjs-fs__mat">
                    <input
                      type="checkbox"
                      checked={on}
                      className="mjs-sr"
                      onChange={() => {
                        const n = on ? sel.filter((x) => x !== m.label) : [...sel, m.label];
                        setSel(n);
                        onMaterialsChange?.(n);
                      }}
                    />
                    <span aria-hidden="true" className={["mjs-fs__box", on && "is-on"].filter(Boolean).join(" ")}>
                      {on ? (
                        <Ic size={12}>
                          <path d="M20 6 9 17l-5-5" />
                        </Ic>
                      ) : null}
                    </span>
                    <span className={on ? "is-on" : undefined}>
                      {m.label} {m.count != null ? <span className="mjs-fs__n">({m.count})</span> : null}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </Section>
      </div>
      <CtaLink
        variant="dark"
        block
        label="Reset filter"
        className="mjs-fs__reset"
        onClick={() => {
          setPrice(-1);
          setSel([]);
          onReset?.();
        }}
      />
    </aside>
  );
}
