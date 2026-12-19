import type { ReactNode } from "react";
import "@majeurs/tokens/majeurs.css";
import "@majeurs/majeurs/styles.css";

// Live demos of the real components. Rendered inside an iframe on the component pages. Only Majeurs CSS is loaded here.
export default function Layout({ children }: { children: ReactNode }) {
  return <div data-theme="majeurs" data-testid="theme-root" style={{ background: "var(--background)", color: "var(--foreground)", minHeight: "100vh", padding: 24 }}>{children}</div>;
}
