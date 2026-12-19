import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "Majeurs Design System v1.0", description: "Majeurs, Mande and Internal tool design systems. We build for scale." };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
