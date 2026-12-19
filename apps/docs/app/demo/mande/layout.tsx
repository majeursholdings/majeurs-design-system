import type { ReactNode } from "react";
import "@majeurs/tokens/mande.css";
import "@majeurs/mande/styles.css";

// Live demos of the real components. Rendered inside an iframe on the component pages. Only Mande CSS is loaded here.
export default function Layout({ children }: { children: ReactNode }) {
  return <div data-theme="mande" data-testid="theme-root" style={{ background: "var(--background)", color: "var(--foreground)", minHeight: "100vh", padding: 24 }}>{children}</div>;
}
