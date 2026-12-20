"use client";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion, type Variants } from "framer-motion";
import "../../styles/base.css";
import "./MobileMenu.css";

export type NavLink = string | { label: string; href?: string };

export const defaultTopBarLinks: NavLink[] = ["About", "Catalogue", "Furniture Care", "Trade Program"];
export const defaultMainNav: NavLink[] = ["Custom-Made Furniture", "Our Collections"];
export const defaultCategories: NavLink[] = ["Armchair", "Beds", "Children", "Office", "Sofa", "Stool", "Table"];

export function normalizeLink(l: NavLink): { label: string; href: string } {
  return typeof l === "string" ? { label: l, href: "#" } : { label: l.label, href: l.href ?? "#" };
}

export type MobileMenuProps = {
  /** Set false to hide. Default shown. */
  open?: boolean;
  /** Shop sub-menu starts expanded. */
  shopOpen?: boolean;
  categories?: NavLink[];
  mainNav?: NavLink[];
  /** Links in the "More from Majeurs" tiles. */
  topBarLinks?: NavLink[];
  id?: string;
  className?: string;
};

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } };
const row: Variants = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeInOut" } } };

const Arrow = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 8L22 12L18 16" />
    <path d="M2 12H22" />
  </svg>
);

/** Full-screen menu for tablet and mobile: stacked rows, Shop expands inline, plus a beige "More from Majeurs" block. */
export function MobileMenu({ open = true, shopOpen = false, categories = defaultCategories, mainNav = defaultMainNav, topBarLinks = defaultTopBarLinks, id = "mobile-menu", className }: MobileMenuProps) {
  const [shop, setShop] = useState(shopOpen);
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence initial={false}>
        {open ? (
          <motion.nav
            key="menu"
            id={id}
            aria-label="Mobile"
            className={["mjs-mm", className].filter(Boolean).join(" ")}
            variants={list}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15, ease: "easeInOut" } }}
          >
            <motion.div className="mjs-mm__in" variants={{ hidden: { opacity: 0, y: -8 }, show: { opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeInOut", staggerChildren: 0.04, delayChildren: 0.05 } } }}>
              <motion.button variants={row} type="button" className="mjs-mm__item" aria-expanded={shop} onClick={() => setShop(!shop)}>
                Shop
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  {shop ? null : <path d="M12 5v14" />}
                </svg>
              </motion.button>
              <AnimatePresence initial={false}>
                {shop ? (
                  <motion.ul
                    key="sub"
                    className="mjs-mm__sub"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1, transition: { duration: 0.2, ease: "easeInOut" } }}
                    exit={{ height: 0, opacity: 0, transition: { duration: 0.15, ease: "easeInOut" } }}
                  >
                    <li>
                      <a href="#">All products</a>
                    </li>
                    {categories.map((c) => {
                      const l = normalizeLink(c);
                      return (
                        <li key={l.label}>
                          <a href={l.href}>{l.label}</a>
                        </li>
                      );
                    })}
                  </motion.ul>
                ) : null}
              </AnimatePresence>
              {mainNav.map((n) => {
                const l = normalizeLink(n);
                return (
                  <motion.a variants={row} key={l.label} href={l.href} className="mjs-mm__item">
                    {l.label}
                  </motion.a>
                );
              })}
              <motion.div variants={row} className="mjs-mm__more">
                <p className="mjs-eyebrow mjs-eyebrow--charcoal">More from Majeurs</p>
                <ul>
                  {topBarLinks.map((n) => {
                    const l = normalizeLink(n);
                    return (
                      <li key={l.label}>
                        <a href={l.href}>
                          {l.label}
                          <Arrow size={14} />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            </motion.div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
}
