import type { ReactNode } from "react";
import Link from "next/link";

// Shell for pages that sit above the systems (home, combined document). Lists all three systems.
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="top">
        <Link href="/" className="brand">Majeurs Design System <span>v1.0</span></Link>
        <nav aria-label="Systems">
          <Link href="/majeurs">Majeurs</Link>
          <Link href="/mande">Mande</Link>
          <Link href="/internal">Internal tool</Link>
          <Link href="/brand">Brand guide</Link>
          <Link href="/about">All three</Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="foot">We build for scale.</footer>
    </>
  );
}
