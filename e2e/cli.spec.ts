import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const root = resolve(__dirname, "..");
const cli = join(root, "packages/cli/bin/majeurs-ds.mjs");
const registry = join(root, "apps/docs/public/r");
const run = (cwd: string, ...args: string[]) => execFileSync("node", [cli, "--registry", registry, ...args], { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const fail = (cwd: string, ...args: string[]) => { try { run(cwd, ...args); return null; } catch (e) { return (e as { stderr: string }).stderr; } };

function app() { const d = mkdtempSync(join(tmpdir(), "mds-")); mkdirSync(join(d, "src")); return d; }
function walk(d: string): string[] { return readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)])); }

test("list prints systems and components", () => {
  const d = app();
  expect(run(d, "list")).toMatch(/majeurs\s+Majeurs[\s\S]*mande\s+Mande[\s\S]*internal\s+Internal tool/);
  expect(run(d, "list", "mande")).toContain("MandeDashboardFrame");
  rmSync(d, { recursive: true });
});

test("init installs tokens, fonts and favicons only for that system", () => {
  const d = app();
  run(d, "init", "internal");
  const base = join(d, "src/design-system/internal");
  expect(existsSync(join(base, "tokens/internal.css"))).toBe(true);
  if (process.env.PUBLIC_BUILD === "1") {
    // public registry does not host the licensed fonts: only the @font-face template is installed
    expect(existsSync(join(base, "fonts"))).toBe(false);
    expect(existsSync(join(base, "tokens/internal-fonts.css"))).toBe(true);
  } else {
    expect(readdirSync(join(base, "fonts")).every((f) => f.startsWith("HelveticaNow"))).toBe(true);
  }
  expect(readdirSync(join(base, "favicons")).every((f) => f.startsWith("internal-"))).toBe(true);
  expect(existsSync(join(d, "src/design-system/majeurs"))).toBe(false);
  rmSync(d, { recursive: true });
});

test("add installs one component with its dependencies and nothing else", () => {
  const d = app();
  const out = run(d, "add", "internal", "InternalMobileNav");
  expect(out).toContain("needs InternalSidebar");
  const comps = readdirSync(join(d, "src/design-system/internal/components")).sort();
  expect(comps).toEqual(expect.arrayContaining(["InternalMobileNav", "InternalSidebar", "Logo"]));
  expect(comps).not.toContain("Table");
  expect(existsSync(join(d, "src/design-system/internal/lib/cx.ts"))).toBe(true);
  rmSync(d, { recursive: true });
});

test("add does not overwrite without --overwrite", () => {
  const d = app();
  run(d, "add", "majeurs", "Skeleton");
  const f = join(d, "src/design-system/majeurs/components/Skeleton/Skeleton.tsx");
  const original = readFileSync(f, "utf8");
  require("node:fs").writeFileSync(f, "// edited\n");
  expect(run(d, "add", "majeurs", "Skeleton")).toContain("skip");
  expect(readFileSync(f, "utf8")).toBe("// edited\n");
  run(d, "add", "majeurs", "Skeleton", "--overwrite");
  expect(readFileSync(f, "utf8")).toBe(original);
  rmSync(d, { recursive: true });
});

test("--dir changes the install root; no src folder falls back to design-system/", () => {
  const d = mkdtempSync(join(tmpdir(), "mds-"));
  run(d, "add", "mande", "Button");
  expect(existsSync(join(d, "design-system/mande/components/Button/Button.tsx"))).toBe(true);
  run(d, "add", "mande", "Button", "--dir", "ui");
  expect(existsSync(join(d, "ui/mande/components/Button/Button.tsx"))).toBe(true);
  rmSync(d, { recursive: true });
});

test("clear errors for unknown system, unknown component and missing names", () => {
  const d = app();
  expect(fail(d, "add", "nope", "Button")).toContain('Unknown system "nope"');
  expect(fail(d, "add", "mande", "Nope")).toContain("Unknown component(s) for mande: Nope");
  expect(fail(d, "add", "mande")).toContain("Name at least one component");
  rmSync(d, { recursive: true });
});

test("installing a system never writes files that mention another system", () => {
  const d = app();
  run(d, "init", "majeurs"); run(d, "add", "majeurs", "--all");
  for (const f of walk(join(d, "src/design-system")).filter((p) => /\.(tsx?|css)$/.test(p))) {
    expect(readFileSync(f, "utf8"), f).not.toMatch(/@majeurs\/(mande|internal)\b|design-system\/(mande|internal)/);
  }
  rmSync(d, { recursive: true });
});
