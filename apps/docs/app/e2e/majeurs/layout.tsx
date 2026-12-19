import type { ReactNode } from "react";
import "@majeurs/tokens/majeurs.css";
import "@majeurs/majeurs/styles.css";

// Test harness: renders the real TSX components for end-to-end tests. Not linked from the site.
export default function Layout({ children }: { children: ReactNode }) {
  return <div data-theme="majeurs" data-testid="theme-root" style={{ background: "var(--background)", color: "var(--foreground)", minHeight: "100vh" }}>{children}</div>;
}
