"use client";
import { useState } from "react";
import "./SiteHeader.css";
import { Logo } from "../Logo/Logo";
import { CurrencySwitcher } from "../CurrencySwitcher/CurrencySwitcher";
import { MobileMenu, defaultMainNav, defaultTopBarLinks, normalizeLink, type NavLink } from "../MobileMenu/MobileMenu";

export type SiteHeaderProps = {
  topBarLinks?: NavLink[];
  mainNav?: NavLink[];
  cartCount?: number;
  currency?: string;
  onCurrencyChange?: (code: string) => void;
  onCart?: () => void;
  onSearch?: () => void;
  homeHref?: string;
  accountHref?: string;
  shopHref?: string;
  /** Hide the beige top bar and desktop nav; always show the menu button. */
  compact?: boolean;
  /** Mobile menu starts open. */
  menuOpen?: boolean;
  className?: string;
};

const Ic = ({ size, children, sw = 1.5 }: { size: number; sw?: number; children: React.ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

/** Beige top bar, then a sticky white bar with logo, centred nav and account, search, cart, currency and menu icons. */
export function SiteHeader({ topBarLinks = defaultTopBarLinks, mainNav = defaultMainNav, cartCount = 0, currency = "NGN", onCurrencyChange, onCart, onSearch, homeHref = "/", accountHref = "#", shopHref = "#", compact, menuOpen, className }: SiteHeaderProps) {
  const [menu, setMenu] = useState(!!menuOpen);
  return (
    <div className={["mjs-hdr", compact && "mjs-hdr--compact", className].filter(Boolean).join(" ")}>
      <div className="mjs-hdr__top">
        <nav aria-label="Company" className="mjs-hdr__topin">
          {topBarLinks.map((n) => {
            const l = normalizeLink(n);
            return (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            );
          })}
        </nav>
      </div>
      <header className="mjs-hdr__bar">
        <div className="mjs-hdr__in">
          <a href={homeHref} aria-label="Majeurs home" className="mjs-hdr__logo">
            <Logo width={compact ? 104 : 151} />
          </a>
          <nav aria-label="Main" className="mjs-hdr__nav">
            <a href={shopHref} className="mjs-hdr__link">
              Shop
              <Ic size={14}>
                <path d="m6 9 6 6 6-6" />
              </Ic>
            </a>
            {mainNav.map((n) => {
              const l = normalizeLink(n);
              return (
                <a key={l.label} href={l.href} className="mjs-hdr__link">
                  {l.label}
                </a>
              );
            })}
          </nav>
          <div className="mjs-hdr__actions">
            <a href={accountHref} title="My account" aria-label="My account" className="mjs-ib">
              <Ic size={18}>
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </Ic>
            </a>
            <button type="button" aria-label="Search products" className="mjs-ib" onClick={onSearch}>
              <Ic size={18}>
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </Ic>
            </button>
            <button type="button" aria-label={`Cart, ${cartCount} items`} className="mjs-ib mjs-ib--rel" onClick={onCart}>
              <Ic size={19}>
                <path d="m15 11-1 9" />
                <path d="m19 11-4-7" />
                <path d="M2 11h20" />
                <path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" />
                <path d="m5 11 4-7" />
                <path d="m9 11 1 9" />
              </Ic>
              {cartCount > 0 ? <span className="mjs-ib__badge">{cartCount}</span> : null}
            </button>
            <CurrencySwitcher currency={currency} onChange={onCurrencyChange} />
            <button type="button" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="mobile-menu" className="mjs-ib mjs-hdr__burger" onClick={() => setMenu(!menu)}>
              <Ic size={24} sw={menu ? 1.5 : 1.75}>
                {menu ? (
                  <>
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </>
                ) : (
                  <>
                    <path d="M4 12h16" />
                    <path d="M4 6h16" />
                    <path d="M4 18h16" />
                  </>
                )}
              </Ic>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menu} className="mjs-mm--abs" mainNav={mainNav} topBarLinks={topBarLinks} />
    </div>
  );
}
