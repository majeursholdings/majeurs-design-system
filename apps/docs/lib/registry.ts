import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const here = process.cwd(); // apps/docs
export const repoRoot = join(here, "../..");
const r = (...p: string[]) => join(here, "public/r", ...p);

export type Item = { name: string; group: string; description: string; registryDependencies: string[]; usage: string };
export type SystemIndex = { system: string; title: string; surface: string; theme: string; components: Item[] };
export type Component = Item & { dependencies: string[]; system: string; files: { path: string; content: string }[] };

export const SYSTEM_IDS = ["majeurs", "mande", "internal"] as const;
export type SystemId = (typeof SYSTEM_IDS)[number];

export const META: Record<SystemId, { title: string; surface: string; tagline: string; theme: string; swatches: string[] }> = {
  majeurs: { title: "Majeurs", surface: "Customer site", tagline: "Square, uppercase, black and gold. The Majeurs storefront.", theme: "majeurs", swatches: ["#000000", "#ffffff", "#f1ece1", "#7a6a3f"] },
  mande: { title: "Mande", surface: "Customer platform", tagline: "Rounded 8px buttons, green and red. The Mande marketplace and dashboards.", theme: "mande", swatches: ["#08783e", "#8c3232", "#f3f5f4", "#171717"] },
  internal: { title: "Internal tool", surface: "Sales and production workflow", tagline: "Warm brown, dense, with dark mode. The staff workflow tool.", theme: "internal", swatches: ["#6e4022", "#faf9f8", "#211d1a", "#c9a24b"] },
};

export function readJson<T>(...p: string[]): T | null {
  const f = r(...p);
  return existsSync(f) ? (JSON.parse(readFileSync(f, "utf8")) as T) : null;
}
export const getSystem = (id: string) => readJson<SystemIndex>(id, "index.json");
export const getComponent = (id: string, name: string) => readJson<Component>(id, `${name}.json`);
export function readDoc(file: string): string {
  const f = join(repoRoot, "docs", file);
  return existsSync(f) ? readFileSync(f, "utf8") : "";
}

// Renders a system document inside a page that already has its own <h1>: headings move down one level.
import { Marked } from "marked";
const demoted = new Marked({ renderer: { heading({ tokens, depth }) { const d = Math.min(depth + 1, 6); return `<h${d}>${this.parser.parseInline(tokens)}</h${d}>\n`; } } });
export const renderDoc = (md: string) => demoted.parse(md) as string;
