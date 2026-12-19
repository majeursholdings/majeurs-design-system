import type { ReactNode } from "react";
import "@majeurs/tokens/mande.css";
import "@majeurs/mande/styles.css";

// Test harness: renders the real TSX components for end-to-end tests. Not linked from the site.
export default function Layout({ children }: { children: ReactNode }) {
  return <div data-theme="mande" data-testid="theme-root" style={{ background: "var(--background)", color: "var(--foreground)", minHeight: "100vh" }}>{children}</div>;
}
