import type { ReactNode } from "react";
import "@majeurs/tokens/internal.css";
import "@majeurs/internal/styles.css";

// Test harness: renders the real TSX components for end-to-end tests. Not linked from the site.
export default function Layout({ children }: { children: ReactNode }) {
  return <div data-theme="internal" data-testid="theme-root" style={{ background: "var(--background)", color: "var(--foreground)", minHeight: "100vh" }}>{children}</div>;
}
